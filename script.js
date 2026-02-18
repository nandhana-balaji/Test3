import * as THREE from 'three'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x000000)

// Sizes
const sizes = {
  width: 600,
  height: 800
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

// Teal Square
const squareGeometry = new THREE.PlaneGeometry(2, 2)
const squareMaterial = new THREE.MeshBasicMaterial({ color: 0x008080 }) // teal
const square = new THREE.Mesh(squareGeometry, squareMaterial)
scene.add(square)

// Pink Circle (centered inside square)
const circleGeometry = new THREE.CircleGeometry(0.6, 64)
const circleMaterial = new THREE.MeshBasicMaterial({ color: 0xff69b4 }) // pink
const circle = new THREE.Mesh(circleGeometry, circleMaterial)
circle.position.z = 0.01 // slightly forward so it renders on top
scene.add(circle)

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)

