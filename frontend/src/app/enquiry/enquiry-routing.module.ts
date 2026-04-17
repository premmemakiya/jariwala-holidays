import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { EnquiryCreateComponent } from "./enquiry-create/enquiry-create.component";
import { EnquiryListComponent } from "./enquiry-list/enquiry-list.component";
import { EnquiryEditComponent } from "./enquiry-edit/enquiry-edit.component";
import { EnquiryViewComponent } from "./enquiry-view/enquiry-view.component";

const routes: Routes = [
  {
    path: "create",
    component: EnquiryCreateComponent,
    data: {
      title: "Add Enquiry",
    },
  },
  {
    path: "list",
    component: EnquiryListComponent,
    data: {
      title: "Enquiry List",
    },
  },
  {
    path: "edit/:id",
    component: EnquiryEditComponent,
    data: {
      title: "Enquiry Edit",
    },
  },
  {
    path: "view/:id",
    component: EnquiryViewComponent,
    data: {
      title: "View Enquiry Detail",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnquiryRoutingModule {}
