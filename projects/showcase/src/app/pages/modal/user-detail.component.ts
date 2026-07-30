import { Component, input } from '@angular/core';

@Component({
  selector: 'showcase-user-detail',
  standalone: true,
  template: `
    <div class="flex flex-col items-center gap-4 py-4">
      <div class="w-16 h-16 rounded-full _shk-bg-primary-soft flex items-center justify-center text-2xl font-bold _shk-text-primary-700">
        {{ name().charAt(0) }}{{ lastName().charAt(0) }}
      </div>
      <div class="text-center">
        <div class="text-lg font-semibold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">{{ name() }} {{ lastName() }}</div>
        <div class="text-sm _shk-text-surface-400">{{ email() }}</div>
      </div>
      <div class="w-full space-y-3 pt-2">
        <div class="flex justify-between text-sm">
          <span class="_shk-text-surface-400">Role</span>
          <span class="font-medium _shk-text-surface-700 dark:[color:var(--shk-surface-700)]">{{ role() }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="_shk-text-surface-400">Status</span>
          <span class="inline-flex items-center gap-1.5 font-medium">
            <span class="w-2 h-2 rounded-full" [class]="active() ? 'bg-emerald-500' : '_shk-text-surface-400'"></span>
            <span [class.text-emerald-600]="active()" [class._shk-text-surface-500]="!active()">{{ active() ? 'Active' : 'Inactive' }}</span>
          </span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="_shk-text-surface-400">Member since</span>
          <span class="font-medium _shk-text-surface-700 dark:[color:var(--shk-surface-700)]">{{ since() }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="_shk-text-surface-400">Team</span>
          <span class="font-medium _shk-text-surface-700 dark:[color:var(--shk-surface-700)]">{{ team() }}</span>
        </div>
      </div>
    </div>
  `,
})
export class UserDetailComponent {
  name = input('Juan');
  lastName = input('Pérez');
  email = input('juan@ejemplo.com');
  role = input('Administrator');
  active = input(true);
  since = input('15 Jan 2024');
  team = input('Sales');
}
