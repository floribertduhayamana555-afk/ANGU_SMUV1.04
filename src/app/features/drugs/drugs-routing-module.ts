import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DrugList } from './drug-list/drug-list';

const routes: Routes = [
  {
    path: '',
    component: DrugList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DrugsRoutingModule {}
