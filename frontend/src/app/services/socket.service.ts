import { Injectable } from "@angular/core";
import { io, Socket } from "socket.io-client";
import { environment } from "../../environments/environment";
import { Observable, Subject } from "rxjs";

@Injectable({
  providedIn: "root"
})
export class SocketService {
  private socket: Socket;
  private notificationSubject = new Subject<any>();

  constructor() {
    this.socket = (io as any)(environment.apiUrl.replace("/api", ""), {
      transports: ["websocket", "polling"]
    });

    this.socket.on("new_notification", (data) => {
      this.notificationSubject.next(data);
    });

    this.socket.on("connect", () => {
      console.log("Connected to Socket server");
    });

    this.socket.on("connect_error", (error) => {
      console.error("Socket Connection Error:", error);
    });
  }

  onNewNotification(): Observable<any> {
    return this.notificationSubject.asObservable();
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
}
