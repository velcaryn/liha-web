import Foundation
import Vision
import CoreImage
import AppKit
// usage: lift in.(webp|jpg|png) out.png
let a = CommandLine.arguments
let ctx = CIContext()
for i in stride(from: 1, to: a.count - 1, by: 2) {
  let src = URL(fileURLWithPath: a[i]), dst = URL(fileURLWithPath: a[i+1])
  guard let ci = CIImage(contentsOf: src) else { print("cannot read \(src.path)"); continue }
  let h = VNImageRequestHandler(ciImage: ci)
  let r = VNGenerateForegroundInstanceMaskRequest()
  do {
    try h.perform([r])
    guard let o = r.results?.first else { print("no subject \(src.lastPathComponent)"); continue }
    let buf = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: false)
    let out = CIImage(cvPixelBuffer: buf)
    try ctx.writePNGRepresentation(of: out, to: dst, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    print("ok \(src.lastPathComponent) instances \(o.allInstances.count)")
  } catch { print("error \(src.lastPathComponent) \(error)") }
}
