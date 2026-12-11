import ToolPlaceholder from './ToolPlaceholder';

// The index lists a few tools that do not have a page of their own yet.
// They are prerendered here so the links open an honest "not built yet" page
// instead of a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: ['latex-to-pdf'] },
    { slug: ['multiple-linear-regression'] },
    { slug: ['regression-statistics'] },
    { slug: ['rotary-table-tent-generator'] },
  ];
}

export default function Page() {
  return <ToolPlaceholder />;
}
