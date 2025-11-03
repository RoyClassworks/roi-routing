import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BassList } from './bass-list';

describe('BassList', () => {
  let component: BassList;
  let fixture: ComponentFixture<BassList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BassList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BassList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
