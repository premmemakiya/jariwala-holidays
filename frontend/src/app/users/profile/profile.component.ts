import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { RestService } from '../../services/rest.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

	profileData: any;
	loggedUser: any;
	apiUrl: any;

	constructor(
		private rest: RestService,
		private router: Router,
		private alertService: ToastrService
	) {
		this.apiUrl = rest.apiUrl;
	}

	ngOnInit() {
		this.rest.checkAuthentication().then((res) => {
			this.loggedUser = res;
			this.getUserProfile();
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

	getUserProfile() {
		this.rest.get('profile').then((result) => {
			this.profileData = result;
		}, (err) => {
			switch (err['status']) {
				case 300 :
					if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
					this.router.navigateByUrl('/');
					break;
				case 401 :
					if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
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
					if (err.error) {
                        for (var row in err.error) {
                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
                        }
                    }
					this.router.navigateByUrl('/');
					break;
			}
		});
	}

}
