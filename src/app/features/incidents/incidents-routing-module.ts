import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IncidentList } from './incident-list/incident-list';

const routes: Routes = [
  {
    path: '',
    component: IncidentList,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IncidentsRoutingModule {}
