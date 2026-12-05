/** Components available in every MDX article without importing them. */
import Steps from './Steps.astro';
import Path from './Path.astro';
import Callout from './Callout.astro';
import CtaCard from './CtaCard.astro';
import Shot from './Shot.astro';
import CompareTable from '../sections/CompareTable.astro';
import CalculatorDemo from '../demo/CalculatorDemo.astro';

export const mdxComponents = { Steps, Path, Callout, CtaCard, Shot, CompareTable, CalculatorDemo };
