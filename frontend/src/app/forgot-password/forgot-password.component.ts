import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { RestService } from '../services/rest.service';
import { Router, NavigationExtras } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

	forgotPasswordForm: FormGroup;
	submitted = false;

	constructor(
		private rest: RestService,
		private router: Router,
		private formBuilder: FormBuilder,
		private alertService: ToastrService,
		private renderer: Renderer2,
		@Inject(DOCUMENT) private document: Document,
	) {
		this.renderer.addClass(this.document.body, "auth-page");
		this.renderer.removeClass(this.document.body, "layout-dark");
      	this.renderer.removeClass(this.document.body, "layout-transparent");
	}

	ngOnInit() {
		this.rest.checkAuthentication().then((res) => {
			this.router.navigateByUrl('/');
		}, (err) => {
		});

		this.forgotPasswordForm = this.formBuilder.group({
			email: ['',[Validators.required, Validators.email]],
		});
	}

    get f() { return this.forgotPasswordForm.controls; }

	forgotPassword() {

		this.submitted = true;
		if (this.forgotPasswordForm.invalid) {
			return;
		}

		this.rest.forgot(this.forgotPasswordForm.value).then((result: any) => {
			this.alertService.success(result.message, '', { "progressBar": true, positionClass: 'toast-top-center' });
			this.router.navigateByUrl('/login');
		}, (err) => {
			switch (err['status']) {
				case 300 :
					if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
					break;
				case 401 :
					if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
					break;
				default :
					if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
					break;
			}
		});
	}

}
