// usage: personmatte <video> <W> <H>  -> raw gray8 frames on stdout (white = person)
import AVFoundation
import Vision
import CoreImage
import Foundation

let args = CommandLine.arguments
let url = URL(fileURLWithPath: args[1])
let W = Int(args[2])!, H = Int(args[3])!
let asset = AVURLAsset(url: url)
let track = asset.tracks(withMediaType: .video)[0]
let reader = try! AVAssetReader(asset: asset)
let out = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
out.alwaysCopiesSampleData = false
reader.add(out)
reader.startReading()
let ctx = CIContext(options: [.workingColorSpace: NSNull()])
var buf = [UInt8](repeating: 0, count: W * H)
var n = 0
let stdout = FileHandle.standardOutput
while let sb = out.copyNextSampleBuffer() {
    guard let pb = CMSampleBufferGetImageBuffer(sb) else { continue }
    autoreleasepool {
        let req = VNGenerateForegroundInstanceMaskRequest()
        let h = VNImageRequestHandler(cvPixelBuffer: pb, options: [:])
        try? h.perform([req])
        if let o = req.results?.first, let m = try? o.generateScaledMaskForImage(forInstances: o.allInstances, from: h) {
            var img = CIImage(cvPixelBuffer: m)
            let sx = CGFloat(W) / img.extent.width, sy = CGFloat(H) / img.extent.height
            img = img.transformed(by: CGAffineTransform(scaleX: sx, y: sy))
            buf.withUnsafeMutableBytes { p in
                ctx.render(img, toBitmap: p.baseAddress!, rowBytes: W, bounds: CGRect(x: 0, y: 0, width: W, height: H), format: .L8, colorSpace: nil)
            }
        } else {
            for i in 0..<buf.count { buf[i] = 0 }
        }
        stdout.write(Data(buf))
    }
    n += 1
    if n % 200 == 0 { FileHandle.standardError.write("\(n)\n".data(using: .utf8)!) }
}
FileHandle.standardError.write("done \(n)\n".data(using: .utf8)!)
