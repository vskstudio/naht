const VERTEX = `
precision highp float;
attribute vec4 aData;
uniform float uTime;
uniform float uDpr;
uniform vec2 uPointer;
uniform float uScroll;
uniform vec4 uBox;
uniform vec2 uRes;
uniform vec2 uMouse;
varying mediump vec4 vColor;
const float PI = 3.14159265359;
float fadeEnds(float t) { return smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.92, 1.0, t)); }
void main() {
    float side = aData.z;
    vec2 p;
    float size;
    if (aData.w == 0.0) {
        float t = fract(aData.x + side * uTime / 16.0);
        float y = -60.0 + 640.0 * t;
        float x = 320.0 + side * 28.0 * cos(PI * (y - 161.0) / 66.0);
        p = vec2(x, y);
        size = 3.0;
        vColor = vec4(vec3(224.0, 72.0, 43.0) / 255.0, 0.95 * fadeEnds(t));
    } else {
        float t = fract(aData.x + aData.w * uTime / 26.0);
        float v = aData.y * 2.0 - 1.0;
        float phase = 2.0 * PI * (t + uTime / 12.0) + v * 3.0;
        float spread = 50.0 + 300.0 * pow(1.0 - t, 1.4);
        float x = 320.0 + side * (30.0 + 700.0 * (1.0 - t));
        float y = 260.0 + v * spread + 12.0 * sin(phase) + side * 8.0 * cos(v * PI);
        p = vec2(x, y) + (1.0 - t) * (16.0 * uPointer - vec2(0.0, 30.0 * uScroll));
        float w = 0.5 + 0.5 * cos(phase + 2.0 * v);
        float near = smoothstep(0.55, 1.0, t);
        size = 1.3 + 1.3 * w + 0.8 * near;
        float alpha = (0.18 + 0.32 * w) * fadeEnds(t) * mix(0.35, 1.0, t);
        vec3 paper = vec3(244.0, 238.0, 225.0) / 255.0;
        vec3 thread = vec3(224.0, 72.0, 43.0) / 255.0;
        vColor = vec4(mix(paper, thread, near * near * 0.55), alpha);
    }
    float a = -7.0 * PI / 180.0;
    vec2 center = vec2(320.0, 260.0);
    p = center + mat2(cos(a), sin(a), -sin(a), cos(a)) * (p - center);
    vec2 px = uBox.xy + p / vec2(640.0, 520.0) * uBox.zw;
    vec2 d = px - uMouse;
    float r = 90.0 * uDpr;
    float push = exp(-dot(d, d) / (r * r));
    px += normalize(d + 0.001) * push * 18.0 * uDpr;
    vec2 ndc = px / uRes * 2.0 - 1.0;
    gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
    gl_PointSize = size * uDpr;
}`

const FRAGMENT = `
precision mediump float;
varying mediump vec4 vColor;
void main() {
    float radius = length(gl_PointCoord - vec2(0.5));
    float alpha = vColor.a * (1.0 - smoothstep(0.33, 0.5, radius));
    gl_FragColor = vec4(vColor.rgb * alpha, alpha);
}`

const OFFSCREEN = -9999
const START_TIME = 6
const LOOP_SECONDS = 208

export function buildPoints(compact: boolean): Float32Array {
    const [cols, rows, strand] = compact ? [36, 22, 100] : [64, 40, 180]
    const out: number[] = []
    for (const side of [-1, 1]) {
        for (let j = 0; j < rows; j++) {
            for (let i = 0; i < cols; i++) {
                out.push((i + 0.5 * (j % 2)) / cols, (j + 0.5) / rows, side, j % 2 ? -1 : 1)
            }
        }
        for (let i = 0; i < strand; i++) out.push(i / strand, 0, side, 0)
    }
    return new Float32Array(out)
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
}

function link(gl: WebGLRenderingContext): WebGLProgram | null {
    const program = gl.createProgram()
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX)
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
    if (!program || !vertex || !fragment) return null
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export type SeamFieldTargets = {
    readonly canvas: HTMLCanvasElement
    readonly hero: HTMLElement
    readonly art: Element
}

export function startSeamField({ canvas, hero, art }: SeamFieldTargets): () => void {
    const gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        depth: false,
        premultipliedAlpha: true,
    })
    const program = gl && link(gl)
    if (!gl || !program) return () => {}
    gl.useProgram(program)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const uniform = (name: string) => gl.getUniformLocation(program, name)
    const uTime = uniform("uTime")
    const uDpr = uniform("uDpr")
    const uPointer = uniform("uPointer")
    const uScroll = uniform("uScroll")
    const uBox = uniform("uBox")
    const uRes = uniform("uRes")
    const uMouse = uniform("uMouse")
    const attribute = gl.getAttribLocation(program, "aData")
    const buffer = gl.createBuffer()

    let count = 0
    let compact: boolean | null = null
    const upload = (nextCompact: boolean) => {
        if (nextCompact === compact) return
        compact = nextCompact
        const data = buildPoints(nextCompact)
        count = data.length / 4
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
        gl.enableVertexAttribArray(attribute)
        gl.vertexAttribPointer(attribute, 4, gl.FLOAT, false, 0, 0)
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const box = { x: 0, y: 0, w: 1, h: 1 }
    const measure = () => {
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
        gl.viewport(0, 0, canvas.width, canvas.height)
        const frame = canvas.getBoundingClientRect()
        const drawing = art.getBoundingClientRect()
        box.x = (drawing.left - frame.left) * dpr
        box.y = (drawing.top - frame.top) * dpr
        box.w = drawing.width * dpr
        box.h = drawing.height * dpr
        upload(window.innerWidth < 600)
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const mouse = { x: OFFSCREEN, y: OFFSCREEN, tx: OFFSCREEN, ty: OFFSCREEN }
    const onMove = (event: PointerEvent) => {
        const area = hero.getBoundingClientRect()
        pointer.tx = ((event.clientX - area.left) / area.width) * 2 - 1
        pointer.ty = ((event.clientY - area.top) / area.height) * 2 - 1
        const frame = canvas.getBoundingClientRect()
        mouse.tx = (event.clientX - frame.left) * dpr
        mouse.ty = (event.clientY - frame.top) * dpr
        if (mouse.x === OFFSCREEN) {
            mouse.x = mouse.tx
            mouse.y = mouse.ty
        }
    }
    const onLeave = () => {
        pointer.tx = 0
        pointer.ty = 0
        Object.assign(mouse, { x: OFFSCREEN, y: OFFSCREEN, tx: OFFSCREEN, ty: OFFSCREEN })
    }
    const finePointer = window.matchMedia("(pointer: fine)").matches
    if (finePointer) {
        hero.addEventListener("pointermove", onMove)
        hero.addEventListener("pointerleave", onLeave)
    }

    let elapsed = START_TIME
    const draw = (dt: number) => {
        const ease = 1 - Math.exp(-dt / 0.24)
        const easeMouse = 1 - Math.exp(-dt / 0.08)
        pointer.x += (pointer.tx - pointer.x) * ease
        pointer.y += (pointer.ty - pointer.y) * ease
        if (mouse.tx !== OFFSCREEN) {
            mouse.x += (mouse.tx - mouse.x) * easeMouse
            mouse.y += (mouse.ty - mouse.y) * easeMouse
        }
        const area = hero.getBoundingClientRect()
        const scroll = Math.min(1, Math.max(0, -area.top / Math.max(1, area.height)))
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.uniform1f(uTime, elapsed % LOOP_SECONDS)
        gl.uniform1f(uDpr, dpr)
        gl.uniform2f(uPointer, pointer.x, pointer.y)
        gl.uniform2f(uMouse, mouse.x, mouse.y)
        gl.uniform1f(uScroll, scroll)
        gl.uniform4f(uBox, box.x, box.y, box.w, box.h)
        gl.uniform2f(uRes, canvas.width, canvas.height)
        gl.drawArrays(gl.POINTS, 0, count)
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let last = 0
    let visible = true
    const loop = (now: number) => {
        frame = requestAnimationFrame(loop)
        if (!visible || document.hidden) {
            last = 0
            return
        }
        const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
        last = now
        elapsed += dt
        draw(dt)
    }
    const applyMotion = () => {
        cancelAnimationFrame(frame)
        last = 0
        if (reducedMotion.matches) {
            elapsed = START_TIME
            draw(1)
        } else {
            frame = requestAnimationFrame(loop)
        }
    }

    const resize = new ResizeObserver(() => {
        measure()
        draw(0)
    })
    resize.observe(canvas)
    resize.observe(art)
    const intersection = new IntersectionObserver(([entry]) => {
        visible = entry?.isIntersecting ?? true
    })
    intersection.observe(canvas)
    measure()
    reducedMotion.addEventListener("change", applyMotion)
    applyMotion()

    return () => {
        cancelAnimationFrame(frame)
        resize.disconnect()
        intersection.disconnect()
        hero.removeEventListener("pointermove", onMove)
        hero.removeEventListener("pointerleave", onLeave)
        reducedMotion.removeEventListener("change", applyMotion)
        gl.deleteBuffer(buffer)
        gl.deleteProgram(program)
    }
}
