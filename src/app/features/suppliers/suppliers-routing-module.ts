import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SupplierList } from './supplier-list/supplier-list';

const routes: Routes = [
  {
    path: '',
    component: SupplierList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SuppliersRoutingModule {}
