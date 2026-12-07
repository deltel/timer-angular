import { AsyncPipe } from '@angular/common';
import { Component, signal, WritableSignal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('timer-angular');

  seconds = new FormControl(0);
  intervalId: WritableSignal<number> | null = null;

  startTimer() {
    this.intervalId = signal(
      setInterval(() => {
        this.seconds.setValue(this.seconds.value! - 1);
      }, 1000),
    );
  }

  stopTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId());
    }
  }
}
