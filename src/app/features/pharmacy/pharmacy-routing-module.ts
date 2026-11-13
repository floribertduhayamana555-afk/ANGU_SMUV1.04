import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PharmacyList } from './pharmacy-list/pharmacy-list';

const routes: Routes = [
  {
    path: '',
    component: PharmacyList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PharmacyRoutingModule {}
