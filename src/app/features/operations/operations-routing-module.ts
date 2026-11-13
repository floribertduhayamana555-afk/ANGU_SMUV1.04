import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OperationList } from './operation-list/operation-list';

const routes: Routes = [
  {
    path: '',
    component: OperationList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OperationsRoutingModule {}
