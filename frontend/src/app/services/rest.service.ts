import { Injectable } from "@angular/core";
import {
  HttpClient,
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from "@angular/common/http";
import { Observable } from "rxjs";
import { HttpHeaders } from "@angular/common/http";
import { map } from "rxjs/operators";
import { LocalStorageService, LocalStorage } from "angular-web-storage";
import { catchError } from "rxjs/operators";

import { Subject } from "rxjs";

@Injectable({
  providedIn: "root"
})
export class RestService {
  public token: any;
  public logoUpdate = new Subject<any>();
  public apiUrl: any;

  apiCallInProgress: number = 0;

  // localStorage.clear();

  constructor(
    private http: HttpClient,
    public local: LocalStorageService
  ) {
    // this.apiUrl = "https://api.jariwalaholidays.in/";

    this.apiUrl = "http://localhost:1155/";

    this.token = ""; //
    this.apiCallInProgress = 0;
  }

  addApiCallInProgress() {
    this.apiCallInProgress++;
  }

  subApiCallInProgress() {
    this.apiCallInProgress--;

    if (this.apiCallInProgress == 0) {
      this.refreshToken();
    }
  }

  // This is for login related apis
  public checkAuthentication() {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({ Authorization: this.token });

        this.http.get(this.apiUrl + "loggedin", { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            resolve(res);
          },
          (err) => {
            this.subApiCallInProgress();
            this.token = "";
            localStorage.setItem("token", "");
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        this.token = "";
        localStorage.setItem("token", "");
        reject("Token not exist");
      }
    });
  }

  public login(credentials) {
    return new Promise((resolve, reject) => {
      let headers = new HttpHeaders({ "Content-Type": "application/json" });

      this.http
        .post(this.apiUrl + "login", credentials, { headers: headers })
        .subscribe(
          (res) => {
            let data = res;
            localStorage.setItem("token", data["token"]);
            // store token in localstorage
            resolve(data);
          },
          (err) => {
            reject(err);
          }
        );
    });
  }

  public forgot(data) {
    return new Promise((resolve, reject) => {
      let headers = new HttpHeaders({ "Content-Type": "application/json" });

      this.http
        .post(this.apiUrl + "forgot-password", data, { headers: headers })
        .subscribe(
          (res) => {
            let data = res;
            resolve(data);
          },
          (err) => {
            reject(err);
          }
        );
    });
  }

  logout() {
    return new Promise((resolve, reject) => {
      //Load token if exists
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json"
        });

        this.http.get(this.apiUrl + "logout", { headers: headers }).subscribe(
          (resp: any) => {
            if (resp && resp.impersonator) {
              this.token = resp.impersonator;
              localStorage.setItem("token", resp.impersonator);
              // this.$window.location.reload();
            } else {
              this.token = "";
              localStorage.setItem("token", "");
            }

            resolve(resp);
          },
          (err) => {
            this.token = "";
            localStorage.setItem("token", "");
            resolve("Logout");
          }
        );
      } else {
        this.token = "";
        localStorage.setItem("token", "");
        resolve("Logout");
      }
    });
  }

  impersonate($userId) {
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json"
        });

        this.http
          .post(
            this.apiUrl + "impersonate",
            { userId: $userId },
            { headers: headers }
          )
          .subscribe(
            (res) => {
              let data = res;
              localStorage.setItem("token", data["token"]);
              this.token = data["token"];
              resolve(data);
            },
            (err) => {
              reject(err);
            }
          );
      } else {
        reject("Token not exist");
      }
    });
  }

  // End of login related apis

  get(url) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");

      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json"
        });
        url = this.apiUrl + "" + url;

        this.http.get(url, { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            let data = res;
            resolve(data);
          },
          (err) => {
            this.subApiCallInProgress();
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        reject("Token not exist");
      }
    });
  }

  getPublic(url) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      let headers = new HttpHeaders({ "Content-Type": "application/json" });
      url = this.apiUrl + "" + url;

      this.http.get(url, { headers: headers }).subscribe(
        (res) => {
          this.subApiCallInProgress();
          let data = res;
          resolve(data);
        },
        (err) => {
          this.subApiCallInProgress();
          reject(err);
        }
      );
    });
  }

  getDatatable(url, params) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json"
        });
        url = this.apiUrl + "" + url;
        this.http.post(url, params, { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            let data = res;
            resolve(data);
          },
          (err) => {
            this.subApiCallInProgress();
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        reject("Token not exist");
      }
    });
  }

  getDatatableWithoutLoader(url, params) {
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json",
          skip_loader: "true"
        });
        url = this.apiUrl + "" + url;
        this.http.post(url, params, { headers: headers }).subscribe(
          (res) => {
            let data = res;
            resolve(data);
          },
          (err) => {
            reject(err);
          }
        );
      } else {
        reject("Token not exist");
      }
    });
  }

  create(url, requestData) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json"
        });
        url = this.apiUrl + "" + url;

        this.http.post(url, requestData, { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            let data = res;
            resolve(data);
          },
          (err) => {
            this.subApiCallInProgress();
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        reject("Token not exist");
      }
    });
  }

  createPublic(url, requestData) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      let headers = new HttpHeaders({ "Content-Type": "application/json" });
      url = this.apiUrl + "" + url;

      this.http.post(url, requestData, { headers: headers }).subscribe(
        (res) => {
          this.subApiCallInProgress();
          let data = res;
          resolve(data);
        },
        (err) => {
          this.subApiCallInProgress();
          reject(err);
        }
      );
    });
  }

  edit(url) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json"
        });
        url = this.apiUrl + "" + url;

        this.http.get(url, { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            let data = res;
            resolve(data);
          },
          (err) => {
            this.subApiCallInProgress();
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        reject("Token not exist");
      }
    });
  }

  getWithoutLogin(url) {
    return new Promise((resolve, reject) => {
      let headers = new HttpHeaders({ "Content-Type": "application/json" });
      url = this.apiUrl + "" + url;

      this.http.get(url, { headers: headers }).subscribe(
        (res) => {
          let data = res;
          resolve(data);
        },
        (err) => {
          reject(err);
        }
      );
    });
  }

  update(url, requestData) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token
        });
        url = this.apiUrl + "" + url;

        this.http.patch(url, requestData, { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            let data = res;
            resolve(data);
          },
          (err) => {
            this.subApiCallInProgress();
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        reject("Token not exist");
      }
    });
  }

  dataWithFile(url, requestData) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({ Authorization: this.token });
        url = this.apiUrl + "" + url;

        this.http.post(url, requestData, { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            let data = res;
            resolve(data);
          },
          (err) => {
            this.subApiCallInProgress();
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        reject("Token not exist");
      }
    });
  }

  delete(url) {
    this.addApiCallInProgress();
    return new Promise((resolve, reject) => {
      this.token = localStorage.getItem("token");
      if (this.token) {
        let headers = new HttpHeaders({
          Authorization: this.token,
          "Content-Type": "application/json"
        });
        url = this.apiUrl + "" + url;

        this.http.delete(url, { headers: headers }).subscribe(
          (res) => {
            this.subApiCallInProgress();
            let data = res;
            resolve(data);
          },
          (err) => {
            this.subApiCallInProgress();
            reject(err);
          }
        );
      } else {
        this.subApiCallInProgress();
        reject("Token not exist");
      }
    });
  }

  refreshToken() {
    this.token = localStorage.getItem("token");
    if (this.token) {
      let headers = new HttpHeaders({
        Authorization: this.token,
        "Content-Type": "application/json"
      });

      this.http
        .get(this.apiUrl + "refresh/token", { headers: headers })
        .subscribe(
          (res) => {
            let data = res;
            localStorage.setItem("token", data["token"]);
          },
          (err) => {}
        );
    }
  }

  // for fetch tour type data
  tourUrl = "http://localhost:8080/tourtypes";
  getData() {
    this.token = localStorage.getItem("token");
    if (this.token) {
      let headers = new HttpHeaders({
        Authorization: this.token,
        "Content-Type": "application/json"
      });

      return this.http.get(this.tourUrl, { headers: headers });
    }
  }
  // for fetch tour type data
}
