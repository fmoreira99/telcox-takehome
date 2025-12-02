import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './error-page.html',
  styleUrls: ['./error-page.scss'],
})
export class ErrorPage {

  message = 'Ocurrio un error inesperado.';

  constructor(private router: Router, private route: ActivatedRoute) {
    const navState = this.router.getCurrentNavigation()?.extras.state as { message?: string } | undefined;
    const queryMessage = this.route.snapshot.queryParamMap.get('mensaje');
    const dataMessage = this.route.snapshot.data['message'] as string | undefined;
    this.message = queryMessage || navState?.message || dataMessage || this.message;
  }

  goHome() {
    this.router.navigate(['/consumo']);
  }
}
