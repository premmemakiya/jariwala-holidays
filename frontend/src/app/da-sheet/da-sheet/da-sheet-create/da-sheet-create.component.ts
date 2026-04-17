import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, FormArray, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import * as XLSX from "xlsx";

@Component({
  selector: "app-da-sheet-create",
  templateUrl: "./da-sheet-create.component.html",
  styleUrls: ["./da-sheet-create.component.scss"],
})
export class DaSheetCreateComponent implements OnInit {
  loggedUser: any;
  submitted = false;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  closeResult: string;
  branchData: any[];
  addDaSheetForm: FormGroup;
  transactionTypeData: any[];
  daSheetData: any[] = [];
  selectedBranch: string;
  uniqueBranches: string[] = [];
  openingBalance: number = 0;
  closingBalance: number = 0;
  branchName: string;
  allDaSheetData: any[];
  startDate: any;
  endDate: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        if (this.isUserAllowedToAccess()) {
          this.getAllBranch();
          this.getTransactionTypeData();
          this.displayBranchName();
          // this.getAllDaSheet();
          this.fetchData();
        } else {
          this.router.navigateByUrl("/");
        }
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

    this.addDaSheetForm = this.formBuilder.group({
      sheet_id: [""],
      date: [, Validators.required],
      transaction_type: [, Validators.required],
      amount: ["", Validators.required],
      branch: [, Validators.required],
      remark: [, Validators.required],
    });
  }
  fetchData() {
    this.getAllDaSheet().then(() => {
      this.searchDaSheet();
    });
  }

  //check role of loggedUser
  isUserAllowedToAccess(): boolean {
    if (!this.loggedUser || !this.loggedUser.roles) {
      return false;
    }
    const allowedRoles = ["Super Admin", "Admin", "User", "Branch"];
    return this.loggedUser.roles.some((role) =>
      allowedRoles.includes(role.name)
    );
  }

  isBranchRole(): boolean {
    const allowedRoles = ["Branch"];
    return this.loggedUser.roles.some((role) =>
      allowedRoles.includes(role.name)
    );
  }

  displayBranchName(): void {
    const hasBranchRole = this.loggedUser.role.includes("Branch");
    if (this.loggedUser && hasBranchRole) {
      this.rest
        .edit("da_sheet/fetch_branch/" + this.loggedUser.id)
        .then((response: any) => {
          if (response && response.branchData) {
            const branchData = response.branchData;
            if (branchData.user_id === this.loggedUser.id) {
              this.branchName = branchData.branch_name;
            } else {
            }
          } else {
          }
        })
        .catch((error) => {
          console.error("Error fetching branch data:", error);
        });
    }
  }

  get f() {
    return this.addDaSheetForm.controls;
  }

  //get branch
  getAllBranch() {
    this.rest.getDatatable("branchmanagement", this.branchData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.branchData = result;
        } else if (result && Array.isArray(result.data)) {
          this.branchData = result.data;
        } else {
          this.branchData = [];
        }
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
  }

  //get transection-type
  getTransactionTypeData() {
    this.rest.getDatatable("transactiontype", this.transactionTypeData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.transactionTypeData = result;
        } else if (result && Array.isArray(result.data)) {
          this.transactionTypeData = result.data;
        } else {
          this.transactionTypeData = [];
        }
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
  }

  showTable: boolean = true;

  //get da-sheets
  getAllDaSheet(): Promise<void> {
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      paging: false,
      ordering: false,
      // pagingType: "full_numbers",
      // pageLength: 10,
      columnDefs: [{ orderable: false, targets: [3] }],
      //serverSide: true,
      info: false,
      processing: true,
    };
    return new Promise<void>((resolve, reject) => {
      this.rest.getDatatable("da_sheet", this.allDaSheetData).then(
        (result: any) => {
          this.allDaSheetData = result.data;
          if (this.isBranchRole()) {
            this.filterDaSheetDataByBranch();
          } else {
            this.daSheetData = this.allDaSheetData;
            this.uniqueBranches = this.getUniqueBranches();
            this.calculateBalances();
          }
          resolve();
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
              this.router.navigateByUrl("/");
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
              if (err.error) {
                for (var row in err.error) {
                  this.alertService.error(err.error[row].message, "", {
                    progressBar: true,
                    positionClass: "toast-top-center",
                  });
                }
              }
              this.router.navigateByUrl("/");
              break;
          }
        }
      );
    });
  }

  filterDaSheetDataByBranch() {
    const branchName = this.branchName;
    if (branchName) {
      this.daSheetData = this.allDaSheetData.filter(
        (entry) => entry.branch === branchName
      );
      this.calculateBalances();
    }
  }

  //fetch unique branches
  getUniqueBranches(): string[] {
    const uniqueBranches: string[] = [];
    this.daSheetData.forEach((entry) => {
      if (entry.branch && !uniqueBranches.includes(entry.branch)) {
        uniqueBranches.push(entry.branch);
      }
    });
    this.selectedBranch = null;
    return uniqueBranches;
  }

  cancelAndRefresh(): void {
    this.addDaSheetForm.reset();
  }

  changedSearchItem() {
    this.getAllDaSheet();
  }

  //add da-sheet
  addDaSheet() {
    let selectedBranch = null;
    if (this.isBranchRole()) {
      selectedBranch = this.branchName;
      this.addDaSheetForm.patchValue({
        branch: this.branchName,
      });
    } else {
      selectedBranch = this.addDaSheetForm.get("branch").value;
    }

    this.submitted = true;
    if (this.addDaSheetForm.invalid) {
      return;
    }

    this.rest.create("da_sheet/createupdate", this.addDaSheetForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });

        const newEntry = this.addDaSheetForm.value;
        newEntry.sheet_id = this.daSheetData ? this.daSheetData.length + 1 : 1;

        if (this.daSheetData === null) {
          this.daSheetData = [newEntry];
        } else {
          this.daSheetData.unshift(newEntry);
        }

        this.calculateBalances();
        // this.uniqueBranches = this.getUniqueBranches();

        this.addDaSheetForm = this.formBuilder.group({
          sheet_id: [""],
          date: [""],
          transaction_type: [,],
          amount: [""],
          branch: [this.isBranchRole() ? this.branchName : ""],
          remark: [""],
        });

        this.addDaSheetForm.reset({
          branch: this.isBranchRole() ? this.branchName : null,
        });
        this.displayBranchName();
        this.selectedBranch = selectedBranch;
        this.searchDaSheet();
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
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  //edit da-sheet
  editDaSheet(daSheetId: number) {
    this.rest.edit("da_sheet/edit/" + daSheetId).then(
      (result: any) => {
        this.addDaSheetForm.patchValue(result);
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
            this.router.navigateByUrl("/");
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
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  //delete da-sheet
  deleteDaSheet(daSheetId: number) {
    swal
      .fire({
        title: this.translate.instant("Are you sure?"),
        text: this.translate.instant("You won't be able to revert this!"),
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#2f8be6",
        cancelButtonColor: "#f7f7f8",
        confirmButtonText: this.translate.instant("Yes, delete it!"),
        cancelButtonText: this.translate.instant("No, cancel"),
        buttonsStyling: false,
        reverseButtons: true,
        customClass: {
          confirmButton:
            "btn btn-info btn-raised btn-custom-size-128 margin-left-10",
          cancelButton: "btn btn-outline-secondary btn-custom-size-128",
        },
      })
      .then(
        function (value) {
          if (value && value.value) {
            this.rest.delete("da_sheet/delete/" + daSheetId).then(
              (result: any) => {
                this.alertService.success(result.message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
                this.daSheetData = this.daSheetData.filter(
                  (item) => item.sheet_id !== daSheetId
                );
                // this.getAllDaSheet();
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
                    if (err.error) {
                      for (var row in err.error) {
                        this.alertService.error(err.error[row].message, "", {
                          progressBar: true,
                          positionClass: "toast-top-center",
                        });
                      }
                    }
                    this.router.navigateByUrl("/");
                    break;
                }
              }
            );
          }
        }.bind(this),
        function (dismiss) {}
      );
  }

  //search da-sheet
  searchDaSheet() {
    if (this.selectedBranch || this.isBranchRole()) {
      let branch = null;
      let startDate = this.startDate;
      let endDate = this.endDate;

      if (this.isBranchRole()) {
        branch = this.branchName;
      } else {
        branch = this.selectedBranch !== "All" ? this.selectedBranch : null;
      }

      this.rest
        .getDatatable("da_sheet/search", { branch, startDate, endDate })
        .then(
          (result: any) => {
            this.daSheetData = result.data;
            this.alertService.success(result.message, "", {
              progressBar: true,
              positionClass: "toast-top-center",
            });
            this.calculateBalances();
          },
          (err) => {
            this.daSheetData = [];
            switch (err.status) {
              case 300:
                if (err.error) {
                  for (const row in err.error) {
                    this.alertService.error(err.error[row].message, "", {
                      progressBar: true,
                      positionClass: "toast-top-center",
                    });
                  }
                }
                break;
            }
          }
        );
    } else {
      this.daSheetData = null;
    }
  }

  // //calculte balances
  // calculateBalances() {
  //   this.daSheetData.forEach((entry) => {
  //     const branchData = this.branchData.find(
  //       (branch) => branch.branch_name === entry.branch
  //     );

  //     if (branchData) {
  //       entry.openingBalance = branchData.opening_balance;

  //       const transactionType = this.transactionTypeData.find(
  //         (transaction) =>
  //           transaction.transaction_name === entry.transaction_type
  //       );

  //       if (transactionType) {
  //         if (transactionType.cr_dr === "Cr") {
  //           // Credit transaction
  //           entry.creditAmount = entry.amount;
  //           entry.debitAmount = null;
  //         } else if (transactionType.cr_dr === "Dr") {
  //           // Debit transaction
  //           entry.creditAmount = null;
  //           entry.debitAmount = entry.amount;
  //         } else {
  //           console.error("Invalid cr_dr value for entry:", entry);
  //           return;
  //         }

  //         entry.closingBalance =
  //           entry.openingBalance +
  //           (entry.creditAmount || 0) -
  //           (entry.debitAmount || 0);

  //       }
  //     }
  //   });
  // }

  calculateBalances() {
    let previousClosingBalanceMap = new Map<string, number>();

    this.daSheetData.forEach((entry) => {
      const branchData = this.branchData.find(
        (branch) => branch.branch_name === entry.branch
      );

      if (branchData) {
        entry.openingBalance =
          previousClosingBalanceMap.get(entry.branch) ||
          branchData.opening_balance;

        const transactionType = this.transactionTypeData.find(
          (transaction) =>
            transaction.transaction_name === entry.transaction_type
        );

        if (transactionType) {
          if (transactionType.cr_dr === "Cr") {
            // Credit transaction
            entry.creditAmount = entry.amount;
            entry.debitAmount = null;
          } else if (transactionType.cr_dr === "Dr") {
            // Debit transaction
            entry.creditAmount = null;
            entry.debitAmount = entry.amount;
          } else {
            console.error("Invalid cr_dr value for entry:", entry);
            return;
          }

          entry.closingBalance =
            entry.openingBalance +
            (entry.creditAmount || 0) -
            (entry.debitAmount || 0);
          previousClosingBalanceMap.set(entry.branch, entry.closingBalance);
        }
      }
    });
  }

  //generate excel report
  exportToExcel(): void {
    const excelData = this.daSheetData.map((item: any, index: number) => {
      return {
        Date: { v: item.date, s: { alignment: { horizontal: "left" } } },
        "Page No": {
          v: index + 1,
          s: { alignment: { horizontal: "left" } },
        },
        "Transaction-Type": {
          v: item.transaction_type,
          s: { alignment: { horizontal: "left" } },
        },
        "Opening Balance": {
          v: item.openingBalance,
          s: { alignment: { horizontal: "left" } },
        },
        Credit: {
          v: item.creditAmount != null ? item.creditAmount : "-",
          s: { alignment: { horizontal: "left" } },
        },
        Debit: {
          v: item.debitAmount != null ? item.debitAmount : "-",
          s: { alignment: { horizontal: "left" } },
        },
        "Closing Balance": {
          v: item.closingBalance,
          s: { alignment: { horizontal: "left" } },
        },
      };
    });

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(excelData);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    ws["!cols"] = [
      { width: 15 }, // Column A
      { width: 15 }, // Column B
      { width: 20 }, // Column C
      { width: 20 }, // Column D
      { width: 15 }, // Column E
      { width: 15 }, // Column F
      { width: 20 }, // Column G
    ];

    const filename = "da_sheet.xlsx";
    XLSX.writeFile(wb, filename);
  }
}
