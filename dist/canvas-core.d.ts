declare function initEngine(): Promise<{
    renderGrid: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
    renderShapes: (ctx: CanvasRenderingContext2D, shapes: any[], width: number) => any[];
}>;

export { initEngine };
