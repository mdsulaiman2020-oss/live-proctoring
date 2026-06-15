import {
  Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit, ChangeDetectorRef,
} from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Subscription } from 'rxjs';
import type { ViolationEvent, TierSettings, ProctorStatus } from './models/violation.types';
import { ViolationDetectionService, IdentityStatus } from './services/violation-detection.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('cameraFeed') private cameraFeedRef!: ElementRef<HTMLVideoElement>;

  status: ProctorStatus   = 'idle';
  tier: TierSettings | null = null;
  violations: ViolationEvent[] = [];
  stream: MediaStream | null   = null;
  identityStatus: IdentityStatus = 'disabled';
  startError = '';

  private subs: Subscription[] = [];

  constructor(
    private proctor: ViolationDetectionService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.subs.push(
      this.proctor.status$.subscribe(s  => { this.status = s; this.cdr.detectChanges(); }),
      this.proctor.tier$.subscribe(t    => { this.tier   = t; this.cdr.detectChanges(); }),
      this.proctor.violations$.subscribe(v => {
        this.violations = [v, ...this.violations].slice(0, 50);
        this.cdr.detectChanges();
      }),
      this.proctor.stream$.subscribe(s => {
        this.stream = s;
        this.attachStream(s);
        this.cdr.detectChanges();
      }),
      this.proctor.identityStatus$.subscribe(id => {
        this.identityStatus = id;
        this.cdr.detectChanges();
      }),
    );
  }

  ngAfterViewInit(): void {
    this.attachStream(this.stream);
  }

  async start(): Promise<void> {
    this.startError = '';
    try {
      await this.proctor.start();
    } catch (err) {
      this.startError = err instanceof Error ? err.message : String(err);
    }
  }

  stop(): void {
    this.proctor.stop();
    this.violations = [];
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
    this.proctor.stop();
  }

  trackByTime(_: number, v: ViolationEvent): number {
    return v.timestamp;
  }

  private attachStream(stream: MediaStream | null): void {
    const el = this.cameraFeedRef?.nativeElement;
    if (el && stream) {
      el.srcObject = stream;
    } else if (el) {
      el.srcObject = null;
    }
  }
}
