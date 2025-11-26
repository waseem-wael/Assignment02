import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  selectedImage: string | null = null;
  isLightVisible = false;

  showLayer(imagePath: string) {
    this.selectedImage = imagePath;
    this.isLightVisible = true;
  }

  closeLayer() {
    this.isLightVisible = false;
  }
}
