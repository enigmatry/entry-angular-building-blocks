import { Overlay, OverlayConfig, OverlayContainer, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  afterNextRender, ChangeDetectionStrategy, Component,
  DestroyRef, DOCUMENT, ElementRef, inject, input,
  TemplateRef, viewChild, ViewContainerRef
} from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { SpinnerOverlayContainer } from '../spinner-overlay-container';

const DEFAULT_DIAMETER = 30;

@Component({
  selector: 'entry-spinner',
  templateUrl: './spinner.component.html',
  providers: [
    Overlay,
    {
      provide: OverlayContainer,
      useClass: SpinnerOverlayContainer
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatProgressSpinner]
})
export class EntrySpinnerComponent {
  private readonly overlay = inject(Overlay);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly overlayContainer = inject(OverlayContainer);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  readonly color = input<ThemePalette>('primary');
  readonly diameter = input(DEFAULT_DIAMETER);
  readonly fullscreen = input(false);
  readonly hasBackgroundOverlay = input(true);

  private readonly templateRef = viewChild.required<TemplateRef<unknown>>('matSpinner');
  private overlayRef: OverlayRef | undefined;

  constructor() {
    // Signal queries have no `static` option, so the template ref is only readable after the first render.
    afterNextRender(() => {
      this.overlayRef = this.createOverlay();
      this.overlayRef.attach(new TemplatePortal(this.templateRef(), this.viewContainerRef));
    });

    this.destroyRef.onDestroy(() => this.disposeOverlayRef());
  }

  private readonly createOverlay = (): OverlayRef => {
    const overlayConfig = new OverlayConfig({
      hasBackdrop: this.hasBackgroundOverlay(),
      positionStrategy: this.overlay.position()
        .global()
        .centerHorizontally()
        .centerVertically()
    });
    this.configureOverlayContainer();
    return this.overlay.create(overlayConfig);
  };

  private readonly configureOverlayContainer = (): void => {
    let appendTo = this.elementRef.nativeElement;
    if (this.fullscreen()) {
      appendTo = this.document.body;
    }
    (this.overlayContainer as SpinnerOverlayContainer)
      .configure(appendTo, { fullscreen: this.fullscreen() });
  };

  private readonly disposeOverlayRef = (): void => {
    if (this.overlayRef) {
      this.overlayRef.detach();
      this.overlayRef.dispose();
    }
  };
}
