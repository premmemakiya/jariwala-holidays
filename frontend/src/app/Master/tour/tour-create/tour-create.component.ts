import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-tour-create",
  templateUrl: "./tour-create.component.html",
  styleUrls: ["./tour-create.component.scss"],
})
export class TourCreateComponent implements OnInit {
  submitted = false;
  addTourForm: FormGroup;
  BusAvailabilityCHeckForm: FormGroup;
  loggedUser: any;
  tour_noData: any[];
  tour_NumberData: any[];
  tourTypeData: any[];
  busTravelData: any[];
  cookData: any;
  statusData = [
    {
      name: "Open",
    },
    {
      name: "Close",
    },
  ];
  acData = [
    {
      name: "Ac",
    },
    {
      name: "Non-Ac",
    },
  ];
  managerData: any[];
  busDetails: any;
  instructionData: any[];
  uploadedFilesGujrati: string[] = [];
  uploadedFilesEnglish: string[] = [];

  constructor(
    private rest: RestService,
    private router: Router,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getInstruction();
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/");
            break;
          case 401:
            this.router.navigateByUrl("/");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            this.router.navigateByUrl("/");
            break;
        }
      }
    );

    this.addTourForm = this.formBuilder.group({
      tour_number: [, Validators.required],
      tour_name: ["", Validators.required],
      tour_days: [""],
      file_number: [""],
      tour_instruction: [],
      status: [],
      page_title: [],
      meta_keyword: [],
      meta_description: [],
      image_gujrati: [],
      image_english: [],
    });
  }

  fileChangeGujrati(e) {
    for (var i = 0; i < e.target.files.length; i++) {
      this.uploadedFilesGujrati.push(e.target.files[i]);
    }
  }

  fileChangeEnglish(e) {
    for (var i = 0; i < e.target.files.length; i++) {
      this.uploadedFilesEnglish.push(e.target.files[i]);
    }
  }

  getInstruction() {
    this.rest.getDatatable("instruction", this.instructionData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.instructionData = result;
        } else if (result && Array.isArray(result.data)) {
          this.instructionData = result.data;
        } else {
          this.instructionData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/tour/list");
            break;
          case 401:
            this.router.navigateByUrl("/tour/list");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }

  get f() {
    return this.addTourForm.controls;
  }

  addTour() {
    this.submitted = true;
    if (this.addTourForm.invalid) {
      return;
    }

    const frmData = new FormData();
    frmData.append("tour_number", this.f.tour_number.value ?? "");
    frmData.append("tour_name", this.f.tour_name.value ?? "");
    frmData.append("tour_days", this.f.tour_days.value ?? "");
    frmData.append("status", this.f.status.value ?? "");
    frmData.append("tour_instruction", this.f.tour_instruction.value ?? "");
    frmData.append("file_number", this.f.file_number.value ?? "");
    frmData.append("page_title", this.f.page_title.value ?? "");
    frmData.append("meta_keyword", this.f.meta_keyword.value ?? "");
    frmData.append("meta_description", this.f.meta_description.value ?? "");

    // For image uploads, append the files if they are not null
    for (var i = 0; i < this.uploadedFilesGujrati.length; i++) {
      frmData.append("image_gujrati", this.uploadedFilesGujrati[i] ?? "");
    }

    for (var i = 0; i < this.uploadedFilesEnglish.length; i++) {
      frmData.append("image_english", this.uploadedFilesEnglish[i] ?? "");
    }

    this.rest.dataWithFile("tourmanagement/create", frmData).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/tour/list");
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            break;
          case 401:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/tour/list");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }
}
