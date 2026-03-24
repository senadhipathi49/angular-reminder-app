import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, interval } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Reminder } from './reminder.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private virtualMinutes = 0;
  private idCounter = 1;

  isFastMode = false;
  currentTime = '';
  reminders: Reminder[] = [];

  newTitle = '';
  newTime = '';

  ngOnInit() {
    const now = new Date();
    this.virtualMinutes = now.getHours() * 60 + now.getMinutes();
    this.updateClock();

    interval(1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.tick());
  }

  private tick() {
    if (this.isFastMode) {
      this.virtualMinutes = (this.virtualMinutes + 1) % 1440;
    } else {
      const now = new Date();
      this.virtualMinutes = now.getHours() * 60 + now.getMinutes();
    }
    this.updateClock();
    this.syncReminderStatus();
  }

  private updateClock() {
    const h = Math.floor(this.virtualMinutes / 60) % 24;
    const m = this.virtualMinutes % 60;
    const period = h < 12 ? 'AM' : 'PM';
    const hour = h % 12 || 12;
    this.currentTime = `${this.pad(hour)}:${this.pad(m)} ${period}`;
  }

  private syncReminderStatus() {
    this.reminders.forEach(r => {
      r.isDone = this.toMinutes(r.time) <= this.virtualMinutes;
    });
  }

  toggleFastMode() {
    this.isFastMode = !this.isFastMode;
  }

  addReminder() {
    if (!this.newTitle.trim() || !this.newTime) return;

    this.reminders.push({
      id: this.idCounter++,
      title: this.newTitle.trim(),
      time: this.newTime,
      isDone: this.toMinutes(this.newTime) <= this.virtualMinutes,
    });

    this.reminders.sort((a, b) => this.toMinutes(a.time) - this.toMinutes(b.time));
    this.newTitle = '';
    this.newTime = '';
  }

  removeReminder(id: number) {
    this.reminders = this.reminders.filter(r => r.id !== id);
  }

  formatTime(time: string): string {
    const [h, m] = time.split(':').map(Number);
    const period = h < 12 ? 'AM' : 'PM';
    return `${h % 12 || 12}:${this.pad(m)} ${period}`;
  }

  private toMinutes(time: string): number {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  }

  private pad(n: number): string {
    return n.toString().padStart(2, '0');
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
