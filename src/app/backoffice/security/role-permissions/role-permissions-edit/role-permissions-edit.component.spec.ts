import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolePermissionsEditComponent } from './role-permissions-edit.component';

describe('RolePermissionsEditComponent', () => {
  let component: RolePermissionsEditComponent;
  let fixture: ComponentFixture<RolePermissionsEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RolePermissionsEditComponent]
    });
    fixture = TestBed.createComponent(RolePermissionsEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
