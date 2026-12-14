import {
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';
import { crewStrengthBucket, crewStrengthTextOn } from './crew-strength-gauge.model';

@Component({
  selector: 'app-crew-strength-gauge',
  standalone: true,
  imports: [],
  templateUrl: './crew-strength-gauge.component.html',
  styleUrl: './crew-strength-gauge.component.scss',
})
export class CrewStrengthGaugeComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  /** Experience / strength score from the backend (e.g. 73.6). */
  score = input.required<number>();

  readonly isOpen = signal(false);

  readonly bucket = computed(() => crewStrengthBucket(this.score()));

  readonly bucketColor = computed(() => this.bucket()[1]);

  readonly bucketFg = computed(() => crewStrengthTextOn(this.bucket()[1]));

  readonly bucketLabel = computed(() => this.bucket()[2]);

  readonly displayScore = computed(() => {
    const value = this.score();
    return Number.isFinite(value) ? String(Math.round(value)) : '—';
  });

  readonly ariaLabel = computed(
    () => `${this.displayScore()} \u2013 ${this.bucketLabel()}`
  );

  toggle(): void {
    this.isOpen.update((open) => !open);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) {
      return;
    }

    const target = event.target as Node | null;
    if (target && !this.host.nativeElement.contains(target)) {
      this.isOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }
}
