import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../../environments/environment";

@Injectable({
  providedIn: "root"
})
export class ActivityLogsService {
  constructor(private http: HttpClient) {}

  getRecentLogs() {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      Authorization: token || "",
      "Content-Type": "application/json"
    });
    return this.http.post(
      `${environment.apiUrl}/activity-logs`,
      {
        length: 10,
        start: 0
      },
      { headers }
    );
  }
}
