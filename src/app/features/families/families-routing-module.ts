import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FamilyList } from './family-list/family-list';

const routes: Routes = [
  {
    path: '',
    component: FamilyList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FamiliesRoutingModule {}
