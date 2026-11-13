import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PurchaseDetList } from './purchase-det-list/purchase-det-list';

const routes: Routes = [
  {
    path: '',
    component: PurchaseDetList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PurchasesRoutingModule {}
