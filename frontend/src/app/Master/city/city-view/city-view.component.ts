import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras, ActivatedRoute } from '@angular/router';
import { RestService } from 'app/services/rest.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-city-view',
  templateUrl: './city-view.component.html',
  styleUrls: ['./city-view.component.scss']
})
export class CityViewComponent implements OnInit {
  cityDetail: any;
  loggedUser: any;
  dtOptions: any;
  id: any;
  constructor(
    private rest: RestService,
		private router: Router,
		private route: ActivatedRoute,
		private alertService: ToastrService
  ) { }

  ngOnInit(): void {
    this.rest.checkAuthentication().then((res) => {
			this.loggedUser = res;

			this.route.params.subscribe(params => {
				this.id = +params['id'];
			});

			this.rest.edit('city/detail/' + this.id).then((result) => {
		        this.cityDetail = result;
		    }, (err) => {
		        switch (err['status']) {
		            case 300 :
		            	if (err.error) {
	                        for (var row in err.error) {
	                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
	                        }
	                    }
		                this.router.navigateByUrl('/city/list');
		                break;
		            case 401 :
		            	if (err.error) {
	                        for (var row in err.error) {
	                            this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
	                        }
	                    }
		                this.router.navigateByUrl('/city/list');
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
		                this.router.navigateByUrl('/city/list');
		                break;
		        }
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

}
