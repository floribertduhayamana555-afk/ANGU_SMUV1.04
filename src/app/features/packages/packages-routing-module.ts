import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PackageList } from './package-list/package-list';

const routes: Routes = [
  {
    path: '',
    component: PackageList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PackagesRoutingModule {}
