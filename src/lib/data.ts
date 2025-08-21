export const studyMaterials = {
  '1': {
    id: '1',
    title: 'Quantum Mechanics Lecture Notes',
    type: 'PDF',
    date: '2024-05-20',
    content: `Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles. It is the foundation of all quantum physics including quantum chemistry, quantum field theory, quantum technology, and quantum information science.
Key concepts in quantum mechanics include the quantization of energy, wave-particle duality, the uncertainty principle, and quantum entanglement.
Quantization is the concept that a physical quantity can only have certain discrete values. For example, the energy of an electron in an atom is quantized.
Wave-particle duality posits that every particle or quantum entity may be described as either a particle or a wave. It expresses the inability of the classical concepts "particle" or "wave" to fully describe the behavior of quantum-scale objects.
The uncertainty principle, developed by Werner Heisenberg, states that there is a fundamental limit to the precision with which certain pairs of physical properties of a particle, known as complementary variables, such as position and momentum, can be known.
Quantum entanglement is a physical phenomenon that occurs when a pair or group of particles is generated, interact, or share spatial proximity in such a way that the quantum state of each particle of the pair or group cannot be described independently of the state of the others, including when the particles are separated by a large distance.`
  },
  '2': {
    id: '2',
    title: 'General Relativity Presentation',
    type: 'PPTX',
    date: '2024-05-18',
    content: `General relativity, also known as the general theory of relativity, is the geometric theory of gravitation published by Albert Einstein in 1915. It is the current description of gravitation in modern physics.
General relativity generalizes special relativity and refines Newton's law of universal gravitation, providing a unified description of gravity as a geometric property of space and time, or spacetime.
In particular, the curvature of spacetime is directly related to the energy and momentum of whatever matter and radiation are present. The relation is specified by the Einstein field equations, a system of second order partial differential equations.
Einstein's theory has important astrophysical implications. For example, it implies the existence of black holes—regions of space in which space and time are distorted in such a way that nothing, not even light, can escape—as an end-state for massive stars.
There is ample evidence that black holes exist. General relativity also predicts the bending of light by gravity and gravitational time dilation.`
  },
  '3': {
    id: '3',
    title: 'Organic Chemistry Handwritten Notes',
    type: 'IMG',
    date: '2024-05-15',
    content: `Organic chemistry is a subdiscipline within chemistry involving the scientific study of the structure, properties, and reactions of organic compounds and organic materials.
Organic compounds are defined as any chemical compounds that contain carbon-hydrogen bonds.
The range of application of organic compounds is enormous and also includes, but is not limited to, pharmaceuticals, petrochemicals, food, explosives, and paints.
A key concept in organic chemistry is the functional group, which is a specific group of atoms or bonds within a compound that is responsible for the characteristic chemical reactions of that compound.
Common functional groups include alcohols, aldehydes, ketones, carboxylic acids, and amines. Understanding the properties and reactivity of these functional groups is essential for predicting the behavior of organic molecules.`
  }
};

export type StudyMaterial = (typeof studyMaterials)['1'];
