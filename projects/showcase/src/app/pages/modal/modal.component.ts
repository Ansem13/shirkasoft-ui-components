import { Component, inject } from '@angular/core';
import { ModalService } from '@shirkasoft/ui-components';
import { UserDetailComponent } from './user-detail.component';
import { EditUserComponent } from './edit-user.component';
import { ProductFormComponent } from './product-form.component';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-modal',
  standalone: true,
  imports: [ShowcaseUsage],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Modal</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Dynamic modal with embedded components and forms.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Examples</h3>
        <div class="flex flex-wrap gap-3">
          <button (click)="openSimple()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            User Detail
          </button>
          <button (click)="openWithForm()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            Edit User
          </button>
          <button (click)="openExpanded()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            Product Form
          </button>
        </div>
      </section>
    </div>
  `,
})
export class ModalPage {
  private modalSrv = inject(ModalService);

  openSimple() {
    this.modalSrv.open({
      title: 'User Detail',
      component: UserDetailComponent,
      showButtons: false,
      width: '380px',
    });
  }

  openWithForm() {
    this.modalSrv.open({
      title: 'Edit User',
      component: EditUserComponent,
      width: '500px',
    });
  }

  openExpanded() {
    this.modalSrv.open({
      title: 'Product Form',
      component: ProductFormComponent,
      showExpandButton: true,
      width: '520px',
    });
  }

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { ModalService } from 'shirkasoft-ui-components';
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