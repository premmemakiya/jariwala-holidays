import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import {
  NgbModal,
  ModalDismissReasons,
  NgbActiveModal,
} from "@ng-bootstrap/ng-bootstrap";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import jsPDF from "jspdf";
@Component({
  selector: "app-package-list",
  templateUrl: "./package-list.component.html",
  styleUrls: ["./package-list.component.scss"],
})
export class PackageListComponent implements OnInit {
  package: any;
  loggedUser: any;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  submitted = false;
  closeResult: string;
  selectedPackage: any;
  getTermsConditions: any;
  package_itinerary: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {
    this.searchItem = "";
  }

  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getAllPackage();
        // this.getSelectedTermsAndCondition();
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

  getAllPackage() {
    this.showTable = false;
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      pagingType: "full_numbers",
      pageLength: 10,
      columnDefs: [{ orderable: false, targets: [3] }],
      serverSide: true,
      processing: true,
      ajax: (dataTablesParameters: any, callback) => {
        if (this.searchItem) {
          dataTablesParameters.search.value = this.searchItem;
        } else {
          dataTablesParameters.search.value = "";
        }

        this.rest.getDatatable("package-data", dataTablesParameters).then(
          (result: any) => {
            if (result.data && result.data.length > 0) {
              this.package = result.data;
            }
            callback({
              recordsTotal: result.total,
              recordsFiltered: result.total,
              data: [],
            });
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
      },
    };

    setTimeout(() => {
      this.showTable = true;
    }, 10);
  }

  changedSearchItem() {
    this.getAllPackage();
  }

  deletePackage(packageId: number) {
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
            this.rest.delete("package/delete/" + packageId).then(
              (result: any) => {
                this.alertService.success(result.message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
                this.getAllPackage();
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

  // --------Download PDF--------------

  async callAllFunctionsUsingPackageId(packageId) {
    const packageDetails = await this.getPackageDetails(packageId);
    const termsConditions = await this.getSelectedTermsAndCondition();
    const itinerary = await this.getIternaryValue(packageId);

    await this.downloadPdf(packageDetails, termsConditions, itinerary);
  }

  async getPackageDetails(packageId) {
    if (this.package && this.package.length) {
      const getPackageDetails = this.package.filter(
        (pack) => pack.package_id == packageId
      );
      return getPackageDetails[0];
    } else {
      return false;
    }
  }

  async getSelectedTermsAndCondition() {
    return new Promise((resolved) => {
      this.rest.get("terms-list").then(
        (result: any) => {
          if (result.data) {
            resolved(result.data);
          }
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

  async getIternaryValue(packageId) {
    return new Promise((resolved) => {
      this.rest.get("packageiternary/" + packageId).then(
        (result: any) => {
          resolved(result);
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
              this.router.navigateByUrl("/package/list");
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
              this.router.navigateByUrl("/package/list");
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
              this.router.navigateByUrl("/package/list");
              break;
          }
        }
      );
    });
  }

  stripHtmlTags(input: string) {
    // Create a DOMParser to parse the string
    const parser = new DOMParser();
    const doc = parser.parseFromString(input, "text/html");

    // Collect all text content recursively
    const extractText = (node) => {
      let texts = [];
      node.childNodes.forEach((child) => {
        if (
          child.nodeType === Node.TEXT_NODE &&
          child.textContent.trim() !== ""
        ) {
          texts.push(child.textContent.trim());
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          texts = texts.concat(extractText(child)); // Recursively extract text
        }
      });
      return texts;
    };

    return extractText(doc.body);
  }
  async addPdfHeader(doc, logo) {
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const maxLogoWidth = 50;
    const maxLogoHeight = 12.5;

    let logoWidth = logo.width;
    let logoHeight = logo.height;

    const widthRatio = maxLogoWidth / logoWidth;
    const heightRatio = maxLogoHeight / logoHeight;
    const scalingRatio = Math.min(widthRatio, heightRatio);

    logoWidth *= scalingRatio;
    logoHeight *= scalingRatio;

    const logoX = 20;
    const logoY = 20; // Increased top margin for better spacing

    let y = logoY;

    doc.addImage(logo, "PNG", logoX, logoY, logoWidth, logoHeight);

    const currentDate = new Date();
    const formattedDate = currentDate.toLocaleDateString("en-GB");

    // Title "Package Quotation"
    doc.setFontSize(18);
    doc.setTextColor("#002e4d");
    doc.setFont("helvetica", "bold");
    doc.text("Package Quotation", pageWidth - 78, logoY + 10);

    // Date below the title
    doc.setFontSize(12);
    doc.setTextColor("#000000");
    doc.setFont("helvetica", "normal");
    doc.text(`Date: ${formattedDate}`, pageWidth - 78, logoY + 18); // Set the position just below the title

    y += 20; // Adjust spacing for the line below

    doc.line(20, y, pageWidth - 20, y); // Draw line below the title
  }

  addSectionHeading(doc, title, y) {
    doc.setFontSize(14);
    doc.setTextColor("#004d80");
    doc.setFont("helvetica", "bold");
    doc.text(title, 20, y);
  }
  addPdfText(
    doc,
    text,
    y,
    x = 23,
    textStyle = { size: 12, color: "#000000", fontStyle: "normal" },
    extra = {}
  ) {
    doc.setFontSize(textStyle.size);
    doc.setTextColor(textStyle.color);
    doc.setFont("helvetica", textStyle.fontStyle);
    doc.text(text, x, y, extra);
  }
  checkYpositionAndAddPage(doc, y) {
    const pageHeight = doc.internal.pageSize.getHeight();
    if (y + 50 > pageHeight) {
      doc.addPage();
      return (y = 20);
    }
    return y;
  }

  async downloadPdf(packageDetails, termsConditions, itinerary) {
    try {
      const doc = new jsPDF("p", "mm", "a4");

      const logo = new Image();
      logo.src = "assets/img/logo.png";
      logo.onload = () => {
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        const textStyle = {
          size: {
            subHeading: 14,
            normalText: 12,
          },
          color: {
            subheading: "#004d80",
            normalText: "#000000",
          },
          fontFamily: "helvetica",
          fontStyle: { normal: "normal", bold: "bold", italic: "italic" },
        };

        let y = 35;
        const spaceBetweenParts = 10;
        const spaceAfterHeading = 5;
        this.addPdfHeader(doc, logo);

        y += spaceBetweenParts;
        // --------- Package Title --------------
        doc.setFontSize(18);
        doc.setTextColor(textStyle.color.subheading);
        doc.setFont(textStyle.fontFamily, textStyle.fontStyle.bold);
        const text = packageDetails.package_name.toUpperCase();
        const textWidth = doc.getTextWidth(text);
        const x = (pageWidth - textWidth) / 2; // Calculate the center position

        doc.text(text, x, 50); // Draw the text at the calculated position

        y += spaceBetweenParts;

        // x,y,width,height
        doc.rect(20, y, pageWidth - 40, 65);

        y += spaceBetweenParts;

        // package status
        this.addPdfText(doc, "Package status : ", y, 23, {
          size: textStyle.size.normalText,
          color: textStyle.color.subheading,
          fontStyle: textStyle.fontStyle.bold,
        });

        // package status value
        this.addPdfText(
          doc,
          `${packageDetails.is_active == 1 ? "Available" : "Not available"}`,
          y,
          60,
          {
            size: textStyle.size.normalText,
            color: `${packageDetails.is_active == 1 ? "#009933" : "#e60000"}`,
            fontStyle: textStyle.fontStyle.normal,
          }
        );

        y += spaceBetweenParts;

        // package code
        this.addPdfText(doc, "Package code :", y, 23, {
          size: textStyle.size.normalText,
          color: textStyle.color.subheading,
          fontStyle: textStyle.fontStyle.bold,
        });

        // package code value
        this.addPdfText(doc, packageDetails.package_code, y, 60, {
          size: textStyle.size.normalText,
          color: textStyle.color.normalText,
          fontStyle: textStyle.fontStyle.normal,
        });

        y += spaceBetweenParts;

        // package name
        this.addPdfText(doc, "Package name:", y, 23, {
          size: textStyle.size.normalText,
          color: textStyle.color.subheading,
          fontStyle: textStyle.fontStyle.bold,
        });

        // package name value
        this.addPdfText(doc, packageDetails.package_name, y, 60, {
          size: textStyle.size.normalText,
          color: textStyle.color.normalText,
          fontStyle: textStyle.fontStyle.normal,
        });

        y += spaceBetweenParts;

        // package type

        this.addPdfText(doc, "Package type :", y, 23, {
          size: textStyle.size.normalText,
          color: textStyle.color.subheading,
          fontStyle: textStyle.fontStyle.bold,
        });

        // package type value
        this.addPdfText(doc, packageDetails.package_type, y, 60, {
          size: textStyle.size.normalText,
          color: textStyle.color.normalText,
          fontStyle: textStyle.fontStyle.normal,
        });

        y += spaceBetweenParts;
        // destination type
        this.addPdfText(doc, "Destination type :", y, 23, {
          size: textStyle.size.normalText,
          color: textStyle.color.subheading,
          fontStyle: textStyle.fontStyle.bold,
        });

        // destination type value
        this.addPdfText(doc, packageDetails.destination_type, y, 60, {
          size: textStyle.size.normalText,
          color: textStyle.color.normalText,
          fontStyle: textStyle.fontStyle.normal,
        });

        y += spaceBetweenParts;
        // package Details
        this.addPdfText(doc, "Package details :", y, 23, {
          size: textStyle.size.normalText,
          color: textStyle.color.subheading,
          fontStyle: textStyle.fontStyle.bold,
        });

        // package status value
        this.addPdfText(doc, packageDetails.package_detail, y, 60, {
          size: textStyle.size.normalText,
          color: textStyle.color.normalText,
          fontStyle: textStyle.fontStyle.normal,
        });

        y += spaceBetweenParts + spaceBetweenParts;
        y = this.checkYpositionAndAddPage(doc, y);

        // ------------Itinerary---------------------------
        this.addSectionHeading(doc, "Itinerary", y);
        y += spaceAfterHeading;

        if (itinerary.length) {
          itinerary.forEach((data, index) => {
            this.addPdfText(
              doc,
              `Day ${data.index_no} - ${data.place} : ${data.iternary}`,
              y + 10 + index * 8,
              23,
              {
                size: textStyle.size.normalText,
                color: textStyle.color.normalText,
                fontStyle: textStyle.fontStyle.normal,
              },
              { maxWidth: pageWidth - 60 }
            );
            y = this.checkYpositionAndAddPage(doc, y);
          });
          y += Math.ceil(itinerary.length / 2) * 10 + 20;
        } else {
          this.addPdfText(
            doc,
            "-Itinerary not provided. or A detailed itinerary will be provided upon booking.-",
            y + 3,
            23,
            {
              size: textStyle.size.normalText,
              color: textStyle.color.normalText,
              fontStyle: textStyle.fontStyle.italic,
            }
          );
        }
        y += spaceBetweenParts;
        y = this.checkYpositionAndAddPage(doc, y);

        // -----------Package Included------------------
        this.addSectionHeading(doc, "Package Included", y);
        y += spaceAfterHeading;
        const include = this.stripHtmlTags(packageDetails.included);
        if (include.length) {
          include.forEach((data, index) => {
            this.addPdfText(
              doc,
              `•  ${data}`,
              y + 10 + index * 8,
              23,
              {
                size: textStyle.size.normalText,
                color: textStyle.color.normalText,
                fontStyle: textStyle.fontStyle.normal,
              },
              { maxWidth: pageWidth - 60 }
            );
            y = this.checkYpositionAndAddPage(doc, y);
          });
          y += Math.ceil(include.length / 2) * 10 + 20;
        } else {
          this.addPdfText(
            doc,
            "-The package does not include any services.-",
            y + 3,
            23,
            {
              size: textStyle.size.normalText,
              color: textStyle.color.normalText,
              fontStyle: textStyle.fontStyle.italic,
            }
          );
        }
        y += spaceBetweenParts + spaceBetweenParts;
        y = this.checkYpositionAndAddPage(doc, y);

        // ----------------Package Excluded-------------------
        this.addSectionHeading(doc, "Package no included", y);
        y += spaceAfterHeading;
        const exclude = this.stripHtmlTags(packageDetails.not_included);
        if (exclude.length) {
          exclude.forEach((data, index) => {
            this.addPdfText(
              doc,
              `•  ${data}`,
              y + 10 + index * 8,
              23,
              {
                size: textStyle.size.normalText,
                color: textStyle.color.normalText,
                fontStyle: textStyle.fontStyle.normal,
              },
              { maxWidth: pageWidth - 60 }
            );
            y = this.checkYpositionAndAddPage(doc, y);
          });
          y += Math.ceil(exclude.length / 2) * 10 + 20;
        } else {
          this.addPdfText(doc, "-Nothing-", y + 3, 23, {
            size: textStyle.size.normalText,
            color: textStyle.color.normalText,
            fontStyle: textStyle.fontStyle.italic,
          });
        }
        y += spaceBetweenParts + spaceBetweenParts;
        y = this.checkYpositionAndAddPage(doc, y);

        //------------ Terms and conditions ------------------

        this.addSectionHeading(doc, "Terms and conditions ", y);
        y += spaceAfterHeading;

        let terms;
        if (termsConditions && termsConditions.length) {
          const getTerms = termsConditions.filter(
            (term) => term.id == packageDetails.package_terms
          );

          terms = this.stripHtmlTags(getTerms[0].terms_details);
        }

        if (terms.length) {
          terms.forEach((data, index) => {
            this.addPdfText(
              doc,
              `•  ${data}`,
              y + 10 + index * 8,
              23,
              {
                size: textStyle.size.normalText,
                color: textStyle.color.normalText,
                fontStyle: textStyle.fontStyle.normal,
              },
              { maxWidth: pageWidth - 60 }
            );
            y = this.checkYpositionAndAddPage(doc, y);
          });
          y += Math.ceil(itinerary.length / 2) * 10 + 20;
        } else {
          this.addPdfText(doc, "-No Terms and condition-", y + 3, 23, {
            size: textStyle.size.normalText,
            color: textStyle.color.normalText,
            fontStyle: textStyle.fontStyle.italic,
          });
        }
        y += spaceBetweenParts;
        y = this.checkYpositionAndAddPage(doc, y);

        doc.save(`package_quotation.pdf`);
      };
    } catch (error) {
      console.error("Error generating PDF:", error.message);
    }
  }
}
