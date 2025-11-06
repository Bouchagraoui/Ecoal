import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolePermissionsAddComponent } from './role-permissions-add.component';

describe('RolePermissionsAddComponent', () => {
  let component: RolePermissionsAddComponent;
  let fixture: ComponentFixture<RolePermissionsAddComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RolePermissionsAddComponent]
    });
    fixture = TestBed.createComponent(RolePermissionsAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
