import { Component, inject } from '@angular/core';
import { ModalService } from '@shirkasoft/ui-components/modal';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { UserDetailComponent } from './user-detail.component';
import { EditUserComponent } from './edit-user.component';
import { ProductFormComponent } from './product-form.component';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-modal',
  standalone: true,
  imports: [ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Modal</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'modalPage.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'modalPage.examples' | transloco" [snippets]="usage">
        <div class="flex flex-wrap gap-3">
          <button (click)="openSimple()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            {{ 'modalPage.userDetail' | transloco }}
          </button>
          <button (click)="openWithForm()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            {{ 'modalPage.editUser' | transloco }}
          </button>
          <button (click)="openExpanded()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            {{ 'modalPage.productForm' | transloco }}
          </button>
        </div>
      </showcase-example>
    </div>
  `,
})
export class ModalPage {
  private modalSrv = inject(ModalService);
  private transloco = inject(TranslocoService);

  openSimple() {
    this.modalSrv.open({
      title: this.transloco.translate('modalPage.userDetail'),
      component: UserDetailComponent,
      showButtons: false,
      width: '380px',
    });
  }

  openWithForm() {
    this.modalSrv.open({
      title: this.transloco.translate('modalPage.editUser'),
      component: EditUserComponent,
      width: '500px',
    });
  }

  openExpanded() {
    this.modalSrv.open({
      title: this.transloco.translate('modalPage.productForm'),
      component: ProductFormComponent,
      showExpandButton: true,
      width: '520px',
    });
  }

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { ModalService } from 'shirkasoft-ui-components/modal';
import { UserDetailComponent } from './user-detail.component';

@Component({
  // ...
})
export class AppComponent {
  private modalSrv = inject(ModalService);

  openDetail() {
    this.modalSrv.open({
      title: 'User Detail',
      component: UserDetailComponent,
      showButtons: false,
      width: '380px',
    });
  }
}`,
    },
    {
      file: 'app.component.html',
      code: `<button (click)="openDetail()">Ver detalle</button>`,
    },
  ];
}