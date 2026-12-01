import Vision
import AppKit
for p in CommandLine.arguments.dropFirst() {
  guard let img = NSImage(contentsOfFile: p), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print(p, "noimg"); continue }
  let req = VNDetectFaceLandmarksRequest()
  try? VNImageRequestHandler(cgImage: cg).perform([req])
  let W = Double(cg.width), H = Double(cg.height)
  for f in req.results ?? [] {
    let b = f.boundingBox
    var eyeY = -1.0
    if let le = f.landmarks?.leftEye, let re = f.landmarks?.rightEye {
      let pts = le.normalizedPoints + re.normalizedPoints
      let ys = pts.map { Double(b.origin.y + $0.y * b.height) }
      eyeY = (1 - ys.reduce(0,+)/Double(ys.count)) * H
    }
    print(String(format: "%@ face cx=%.0f cy=%.0f w=%.0f h=%.0f eyeY=%.0f", (p as NSString).lastPathComponent, (b.midX)*W, (1-b.midY)*H, b.width*W, b.height*H, eyeY))
  }
}
