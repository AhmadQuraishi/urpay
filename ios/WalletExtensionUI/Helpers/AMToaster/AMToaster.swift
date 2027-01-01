//
//  AMToaster.swift
//  AMToaster
//
//  Created by Amr Mohamed on 8/29/18.
//  Copyright © 2018 Amr Mohamed. All rights reserved.
//

import UIKit

class AMToaster: UIView {
  enum ToastType {
    case success, error, warning, custom(UIImage), none
    
    var image: UIImage? {
      switch self {
      case .success: return #imageLiteral(resourceName: "toast_success")
      case .error: return #imageLiteral(resourceName: "toast_error")
      case .warning: return #imageLiteral(resourceName: "toast_warning")
      case .custom(let image): return image
      default: return nil
      }
    }
  }
  
  @IBOutlet var textLabel: UILabel!
  @IBOutlet var imageView: UIImageView!
  
  /// This array holds all the current toasts
  private static var allToasts = [AMToaster]()
  
  private init() { super.init(frame: .zero) }
  private override init(frame: CGRect) { super.init(frame: frame) }
  
  required init?(coder: NSCoder) {
    super.init(coder: coder)
  }
  
  override func awakeFromNib() {
    super.awakeFromNib()
    setupViewAppearance()
    isUserInteractionEnabled = false
    translatesAutoresizingMaskIntoConstraints = false
  }
  
  private func setupViewAppearance() {
    layer.shadowRadius = 25.0
    layer.shadowOpacity = 0.25
    layer.shadowOffset = .zero
  }
  
  public static func toast(_ error: LocalizedError, type: ToastType = .error, in viewController: UIViewController) {
         toast(error.errorDescription ?? error.localizedDescription, type: type, in: viewController)
     }
     
     public static func toast(_ error: Error, type: ToastType = .error, in viewController: UIViewController) {
         toast(error.localizedDescription, type: type, in: viewController)
     }
     
     @MainActor
     public static func toast(_ text: String, type: ToastType = .none, in viewController: UIViewController) {
    switch type {
    case .success: UINotificationFeedbackGenerator().notificationOccurred(.success)
    case .warning: UINotificationFeedbackGenerator().notificationOccurred(.warning)
    case .error: UINotificationFeedbackGenerator().notificationOccurred(.error)
    default: UINotificationFeedbackGenerator().notificationOccurred(.success)
    }
    
    DispatchQueue.main.async {
      guard let view = Bundle.main.loadNibNamed("AMToaster", owner: nil, options: nil)?.first as? AMToaster else {
        return
      }
      
      viewController.view.addSubview(view)
      view.show(
        with: text.trimmingCharacters(in: .whitespacesAndNewlines),
        type: type,
        on: viewController
      )
    }
  }
  
  private func show(with text: String, type: ToastType, on viewController: UIViewController) {
    guard !text.isEmpty else { return }
    
    textLabel.text = text
    imageView.image = type.image
    imageView.isHidden = type.image == nil
    
    viewController.view.addSubview(self)
    
    var topConstraints = [NSLayoutConstraint]()
    
    if Self.allToasts.isEmpty {
      topConstraints += [topAnchor.constraint(equalTo: viewController.view.safeAreaLayoutGuide.topAnchor)]
    } else if let last = Self.allToasts.last {
      topConstraints += [topAnchor.constraint(equalTo: last.bottomAnchor)]
    }
    
    Self.allToasts.append(self)
    
    NSLayoutConstraint.activate(
      topConstraints + [
        centerXAnchor.constraint(equalTo: viewController.view.centerXAnchor),
        leadingAnchor.constraint(greaterThanOrEqualTo: viewController.view.leadingAnchor, constant: 10),
        trailingAnchor.constraint(lessThanOrEqualTo: viewController.view.trailingAnchor, constant: -10)
      ]
    )
    
    transform = transform.translatedBy(x: 0, y: -frame.maxY)
    UIView.animate(withDuration: 0.5, delay: 0, usingSpringWithDamping: 0.7, initialSpringVelocity: 5, options: [.curveEaseInOut], animations: {
      self.transform = .identity
    }) { _ in
      DispatchQueue.main.asyncAfter(deadline: .now() + 5) {
        self.hide()
      }
    }
  }
  
  
  private func hide() {
    UIView.animate(withDuration: 0.5, delay: 0, usingSpringWithDamping: 0.7, initialSpringVelocity: 5, options: [.curveEaseInOut], animations: {
      self.transform = self.transform.translatedBy(x: 0, y: -self.frame.maxY)
    }) { _ in
      self.removeFromSuperview()
      Self.allToasts.removeFirst()
      UIView.animate(withDuration: 0.25) {
        if let first = Self.allToasts.first, let window = first.window {
          first.topAnchor.constraint(equalTo: window.safeAreaLayoutGuide.topAnchor).isActive = true
          window.layoutIfNeeded()
        }
      }
    }
  }
}
