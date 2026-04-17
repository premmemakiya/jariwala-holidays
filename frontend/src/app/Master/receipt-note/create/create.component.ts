import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-create",
  templateUrl: "./create.component.html",
  styleUrls: ["./create.component.scss"]
})
export class CreateComponent implements OnInit {
  addReceiptNoteForm: FormGroup;
  submitted = false;
  masterId: any = null;

  constructor(
    private formBuilder: FormBuilder,
    private rest: RestService,
    private router: Router,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.addReceiptNoteForm = this.formBuilder.group({
      receipt_detail: ["", Validators.required]
    });

    this.rest.getDatatable("receiptnote", {}).then((result: any) => {
      let items = Array.isArray(result) ? result : result?.data || [];
      if (items.length > 0) {
        this.masterId = items[0].id;
        this.addReceiptNoteForm.patchValue({
          receipt_detail: items[0].receipt_detail
        });
      }
    });
  }

  get f() {
    return this.addReceiptNoteForm.controls;
  }

  addReceiptNote() {
    this.submitted = true;
    if (this.addReceiptNoteForm.invalid) {
      return;
    }

    if (this.masterId) {
      this.rest
        .update(
          "receiptnote/update/" + this.masterId,
          this.addReceiptNoteForm.value
        )
        .then(
          (result: any) => {
            this.alertService.success(result.message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
            });
          },
          (err) => {
            this.alertService.error(err.error.message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
            });
          }
        );
    } else {
      this.rest
        .create("receiptnote/create", this.addReceiptNoteForm.value)
        .then(
          (result: any) => {
            this.alertService.success(result.message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
            });
          },
          (err) => {
            this.alertService.error(err.error.message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
            });
          }
        );
    }
  }
}
