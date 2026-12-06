import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  Badge,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Label,
  Pagination,
  PaginationButton,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  Textarea,
} from '../data/components';

describe('Badge', () => {
  it('renders a span with variant/size data attributes and forwards the ref', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} variant="success" size="lg" className="extra">
        Online
      </Badge>,
    );
    const el = screen.getByText('Online');
    expect(el.tagName).toBe('SPAN');
    expect(el).toHaveAttribute('data-variant', 'success');
    expect(el).toHaveAttribute('data-size', 'lg');
    expect(el).toHaveClass('extra');
    expect(ref.current).toBe(el);
  });

  it('supports the render prop', () => {
    render(<Badge render={<a href="/new" />}>New</Badge>);
    expect(screen.getByRole('link', { name: 'New' })).toHaveAttribute('href', '/new');
  });

  it('lets the user className win over built-in classes', () => {
    render(<Badge className="px-8">x</Badge>);
    const el = screen.getByText('x');
    expect(el).toHaveClass('px-8');
    expect(el).not.toHaveClass('px-2.5');
  });
});

describe('Card', () => {
  it('composes its parts', () => {
    render(
      <Card variant="outlined" data-testid="card">
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );
    expect(screen.getByTestId('card')).toHaveAttribute('data-variant', 'outlined');
    expect(screen.getByRole('heading', { level: 3, name: 'Title' })).toBeInTheDocument();
    expect(screen.getByText('Description').tagName).toBe('P');
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('lets CardTitle change the heading level through render', () => {
    render(<CardTitle render={<h2 />}>Section</CardTitle>);
    expect(screen.getByRole('heading', { level: 2, name: 'Section' })).toBeInTheDocument();
  });
});

describe('Breadcrumb', () => {
  it('renders a labelled nav landmark and marks the current page', () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink active>Settings</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByText('Settings')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Settings')).toHaveAttribute('data-current');
    expect(screen.getByText('Home')).not.toHaveAttribute('aria-current');
    expect(screen.getByText('More')).toHaveClass('sr-only');
    // separators are presentational and hidden from AT
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('allows overriding the landmark label', () => {
    render(<Breadcrumb aria-label="Ruta" />);
    expect(screen.getByRole('navigation', { name: 'Ruta' })).toBeInTheDocument();
  });
});

describe('Pagination', () => {
  it('renders a nav, marks the active page and disables prev/next', () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious disabled />
          </PaginationItem>
          <PaginationItem>
            <PaginationButton active>1</PaginationButton>
          </PaginationItem>
          <PaginationItem>
            <PaginationButton>2</PaginationButton>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    expect(screen.getByRole('navigation', { name: 'pagination' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: '1' })).toHaveAttribute('data-active');
    expect(screen.getByRole('button', { name: '2' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('button', { name: 'Go to previous page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeEnabled();
    expect(screen.getByText('More pages')).toBeInTheDocument();
  });
});

describe('Label', () => {
  it('associates with its control', () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>,
    );
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });
});

describe('Textarea', () => {
  it('renders a textarea, forwards the ref and supports a label', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(
      <>
        <Label htmlFor="msg">Message</Label>
        <Textarea id="msg" ref={ref} rows={4} placeholder="Write..." defaultValue="hola" />
      </>,
    );
    const el = screen.getByLabelText('Message') as HTMLTextAreaElement;
    expect(el.tagName).toBe('TEXTAREA');
    expect(el.value).toBe('hola');
    expect(el).toHaveAttribute('rows', '4');
    expect(ref.current).toBe(el);
  });

  it('reflects disabled', () => {
    render(<Textarea disabled aria-label="x" />);
    expect(screen.getByLabelText('x')).toBeDisabled();
  });
});

describe('Button', () => {
  it('renders a button of type "button" and respects disabled', () => {
    render(
      <>
        <Button>Go</Button>
        <Button disabled>Nope</Button>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('button', { name: 'Nope' })).toBeDisabled();
  });
});
