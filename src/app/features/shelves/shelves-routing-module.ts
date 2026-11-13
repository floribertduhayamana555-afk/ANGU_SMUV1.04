import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ShelfList } from './shelf-list/shelf-list';

const routes: Routes = [
  {
    path: '',
    component: ShelfList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ShelvesRoutingModule {}
