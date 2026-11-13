import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TypeList } from './type-list/type-list';

const routes: Routes = [
  {
    path: '',
    component: TypeList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TypesRoutingModule {}
