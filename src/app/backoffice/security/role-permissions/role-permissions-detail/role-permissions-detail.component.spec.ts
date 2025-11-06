import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolePermissionsDetailComponent } from './role-permissions-detail.component';

describe('RolePermissionsDetailComponent', () => {
  let component: RolePermissionsDetailComponent;
  let fixture: ComponentFixture<RolePermissionsDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RolePermissionsDetailComponent]
    });
    fixture = TestBed.createComponent(RolePermissionsDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
