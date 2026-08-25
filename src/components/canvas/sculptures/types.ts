import type * as THREE from 'three';

export interface SculptureMaterials {
    shell: THREE.MeshPhysicalMaterial;
    accent: THREE.MeshPhysicalMaterial;
    detail: THREE.MeshPhysicalMaterial;
}
