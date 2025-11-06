import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleUsersListComponent } from './role-users-list.component';

describe('RoleUsersListComponent', () => {
  let component: RoleUsersListComponent;
  let fixture: ComponentFixture<RoleUsersListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RoleUsersListComponent]
    });
    fixture = TestBed.createComponent(RoleUsersListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
