import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AppModule {
  id: string;
  code: string;
  name: string;
  icon?: string;
  color?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  
}
