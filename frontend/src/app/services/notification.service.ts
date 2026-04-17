import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Observable } from "rxjs";
import { io, Socket } from "socket.io-client";
import { ToastrService } from "ngx-toastr";
import { Router } from "@angular/router";
import { RestService } from "./rest.service";

@Injectable({
  providedIn: "root"
})
export class NotificationService {
  private apiUrl = environment.apiUrl;
  private socket: Socket | undefined;
  private readonly socketUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router,
    private rest: RestService
  ) {}

  // =========================
  // 🔐 AUTH HEADERS
  // =========================
  private getHeaders() {
    const token = localStorage.getItem("token");
    return {
      headers: { Authorization: token || "" }
    };
  }

  // =========================
  // 📡 API METHODS
  // =========================
  getUnreadNotifications(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}notifications/unread/`,
      this.getHeaders()
    );
  }

  markAsRead(id: number): Observable<any> {
    return this.http.patch(
      `${this.apiUrl}notifications/read/${id}`,
      {},
      this.getHeaders()
    );
  }

  markAllAsRead(): Observable<any> {
    return this.http.patch(
      `${this.apiUrl}notifications/read-all`,
      {},
      this.getHeaders()
    );
  }

  // =========================
  // 🔌 INIT (Socket + optional push trigger)
  // =========================
  init() {
    this.rest
      .checkAuthentication()
      .then((userData: any) => {
        if (userData && userData.id) {
          this.connect(userData.id);
        }
      })
      .catch(() => {});
  }

  // =========================
  // 🔗 SOCKET CONNECTION
  // =========================
  private connect(userId: string | number) {
    if (this.socket && this.socket.connected) return;

    this.socket = io(this.socketUrl);

    this.socket.on("connect", () => {
      console.log("Connected to notification server");
      this.socket?.emit("register", userId);
    });

    this.socket.on("payment_received", (data: any) => {
      this.showNotification(data);
    });

    this.socket.on("disconnect", () => {
      console.log("Disconnected from notification server");
    });
  }

  // =========================
  // 🔔 ENABLE PUSH (CALL FROM BUTTON)
  // =========================
  async enablePushNotifications(userId: string | number) {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      console.warn("Push not supported");
      return;
    }

    try {
      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        console.warn("Permission denied");
        return;
      }

      const registration = await navigator.serviceWorker.register("/src/sw.js");

      const res: any = await this.rest.getWithoutLogin(
        "notifications/vapid-public-key"
      );

      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(res.publicKey)
      });

      await this.rest.create("notifications/subscribe", {
        subscription,
        user_id: userId
      });

      console.log("Push enabled");
    } catch (err) {
      console.error("Push setup failed:", err);
    }
  }

  // =========================
  // 🔔 SHOW NOTIFICATION
  // =========================
  private showNotification(data: any) {
    // Toastr
    const toast = this.toastr.success(
      data.message || `You received $${data.amount}`,
      data.title || "Notification",
      {
        timeOut: 10000,
        progressBar: true,
        closeButton: true
      }
    );

    toast.onTap.subscribe(() => {
      if (data.redirect_url) {
        this.router.navigateByUrl(data.redirect_url);
      }
    });

    // Native Notification
    if (Notification.permission === "granted") {
      const notification = new Notification(data.title || "Notification", {
        body: data.message,
        icon: "assets/icon.png"
      });

      notification.onclick = () => {
        window.focus();
        if (data.redirect_url) {
          this.router.navigateByUrl(data.redirect_url);
        }
      };
    }
  }

  // =========================
  // 🔧 HELPER
  // =========================
  private urlBase64ToUint8Array(base64String: string) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }

    return outputArray;
  }

  // =========================
  // ❌ DISCONNECT
  // =========================
  disconnect() {
    this.socket?.disconnect();
  }
}
