import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  focus1 = false;
  focus2 = false;
  focus3 = false;
  focus4 = false;

  handleInput(event: Event, field: number) {
    const input = event.target as HTMLInputElement;
    const hasValue = input.value.length > 0;

    switch (field) {
      case 1:
        this.focus1 = hasValue;
        break;
      case 2:
        this.focus2 = hasValue;
        break;
      case 3:
        this.focus3 = hasValue;
        break;
      case 4:
        this.focus4 = hasValue;
        break;
    }
  }
}
