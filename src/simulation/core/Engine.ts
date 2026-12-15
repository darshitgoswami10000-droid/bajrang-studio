
import * as THREE from 'three/webgpu';

export class Engine {
  public renderer: THREE.WebGPURenderer;
  public timer: THREE.Timer;

  constructor(container: HTMLElement) {
    this.renderer = new THREE.WebGPURenderer({ antialias: true });
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(container.clientWidth, container.clientHeight, false);

    // Ensure the canvas is sized by CSS so physical resizing is fluid
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';

    // Use default shadow map (PCF) as VSM support in WebGPU/NodeMaterial can be sensitive
    this.renderer.shadowMap.enabled = true;

    container.appendChild(this.renderer.domElement);
    this.timer = new THREE.Timer();

    // If the 3D scene cannot start (no WebGPU adapter, or a renderer error), say so
    // instead of leaving an empty grey box.
    this.onGlobalError = (ev: ErrorEvent) => {
      const message = String((ev && ev.message) || '');
      if (/isInterleavedBufferAttribute|WebGPU|WebGPUAdapter/i.test(message)) {
        this.showFallback();
      }
    };
    window.addEventListener('error', this.onGlobalError);
  }

  public async init() {
    try {
      const gpu = (navigator as any).gpu;
      if (!gpu) throw new Error('WebGPU is not available in this browser');
      const adapter = await gpu.requestAdapter();
      if (!adapter) throw new Error('No WebGPU adapter available');
      await this.renderer.init();
    } catch (e) {
      console.error("WebGPU initialization failed:", e);
      this.showFallback();
    }
  }

  public onResize(width: number, height: number) {
    this.renderer.setSize(width, height, false);
  }

  public render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    if (this.renderFailed) return;
    try {
      this.renderer.render(scene, camera);
    } catch (e) {
      this.renderFailed = true;
      console.error("3D render failed:", e);
      this.showFallback();
    }
  }

  private renderFailed = false;
  private onGlobalError?: (ev: ErrorEvent) => void;

  private showFallback() {
    const parent = this.renderer.domElement.parentElement;
    if (!parent) return;
    if (parent.querySelector('[data-3d-fallback]')) return;
    const el = document.createElement('div');
    el.setAttribute('data-3d-fallback', 'true');
    el.style.cssText =
      'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:28px;text-align:center;' +
      'font:500 14px/1.6 system-ui,-apple-system,sans-serif;color:#52525b;background:#f4f4f5;z-index:5;';
    el.innerHTML =
      '<div style="max-width:340px">' +
      '<div style="font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#18181b;margin-bottom:8px">3D office not available here</div>' +
      'This browser could not start the 3D scene. It needs WebGPU: Chrome 121 or newer on Android 12+, or a recent Chrome, Edge or Safari on a computer. The rest of the page (teams, logs, team editor) still works.' +
      '</div>';
    parent.appendChild(el);
  }

  public dispose() {
    if (this.onGlobalError) window.removeEventListener('error', this.onGlobalError);
    this.renderer.dispose();
  }
}
