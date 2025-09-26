export default function Project() {
  return (
    <section
      id="project"  // ✅ Must exactly match what you call in handleScroll
      className="min-h-screen flex flex-col justify-center items-center px-6 bg-darkBg text-gray-300"
    >
      <h2 className="text-4xl font-bold text-purple-400 mb-6">Our Project</h2>
      <p className="max-w-3xl text-center text-lg">
        The picoEtcher system is built to guarantee both physical durability and data security for critical railway components. It begins by converting raw component data into a GS1 DataMatrix, a compact, high-capacity barcode designed for supply chain tracking. Using Python scripts and NumPy arrays, this data is precisely transformed into a laser-ready format, ensuring pixel-level accuracy. For secure and reliable communication, the system uses the OPC UA protocol, a widely trusted industrial standard. The laser then etches the DataMatrix directly onto metal surfaces using Direct Part Marking (DPM), creating a permanent, tamper-evident identifier. To withstand extreme conditions such as heat, corrosion, and wear, techniques like depth-optimized etching and contrast testing are applied. On the digital side, cryptographic signatures are embedded within each code, making tampering and counterfeiting virtually impossible. By combining precision engineering, secure communication, and advanced cryptography, picoEtcher ensures every marked component is both durable and secure safeguarding railway infrastructure for the long run.
      </p>
    </section>
  );
}
