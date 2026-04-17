import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { RestService } from '../../services/rest.service';
import { ToastrService } from 'ngx-toastr';
import { PasswordValidation } from './password-validation';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {

	changePasswordForm: FormGroup;
  	submitted = false;
    loggedUser: any;

    oldFieldTextType = false;
    newFieldTextType = false;
    confirmFieldTextType = false;

    constructor(
		private rest: RestService,
        private router: Router,
        private route: ActivatedRoute,
        private formBuilder:FormBuilder,
        private alertService: ToastrService
	) { }

	ngOnInit() {
        this.rest.checkAuthentication().then((res) => {
            this.loggedUser = res;

            this.changePasswordForm = this.formBuilder.group({
                old_password: ['',[ Validators.minLength(6), Validators.required ]],
                password: ['',[ Validators.minLength(6), Validators.required ]],
                confirmPassword: ['',[ Validators.minLength(6), Validators.required ]],
            }, {
                validator: PasswordValidation.MatchPassword
            });
        }, (err) => {
            switch (err['status']) {
                case 300 :
                    this.router.navigateByUrl('/');
                    break;
                case 401 :
                    this.router.navigateByUrl('/');
                    break;
                case 422:
                    if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
                    this.router.navigateByUrl('/login');
                    break;
                default :
                    this.router.navigateByUrl('/');
                    break;
            }
        });
	}

    toggleOldFieldTextType() {
        this.oldFieldTextType = !this.oldFieldTextType;
    }
    toggleNewFieldTextType() {
        this.newFieldTextType = !this.newFieldTextType;
    }
    toggleConfirmFieldTextType() {
        this.confirmFieldTextType = !this.confirmFieldTextType;
    }

	get f() { return this.changePasswordForm.controls; }

    changePassword() {

		this.submitted = true;
        if (this.changePasswordForm.invalid) {
            return;
        }

		this.rest.create('change-password', this.changePasswordForm.value).then((result: any) => {
            this.alertService.success(result.message, '', { "progressBar": true, positionClass: 'toast-top-center' });
            this.router.navigateByUrl('/user/profile');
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
                    this.router.navigateByUrl('/user/profile');
                    break;
                case 422:
                    if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
                    this.router.navigateByUrl('/login');
                    break;
                default :
                	if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
                    this.router.navigateByUrl('/user/profile');
                    break;
            }
        });
	}

}
