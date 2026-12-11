/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // An AI that fetches the page finds llms.txt only if told: in the visible text, since fetch tools
  // often drop <head>, and as a <link> for crawlers that read it.
  it('points AI agents at llms.txt', () => {
    const link = fixture.nativeElement.querySelector('a[href="/llms.txt"]');
    expect(link?.textContent).toContain('preforms.dev/llms.txt');
    expect(readFileSync('src/index.html', 'utf-8')).toMatch(
      /<link rel="alternate" type="text\/plain" href="\/llms\.txt"/,
    );
  });
});
