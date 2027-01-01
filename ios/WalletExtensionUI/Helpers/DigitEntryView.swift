//
//  DigitEntryView.swift
//
//  Copyright (c) 2020 MO4 Network (https://github.com/mo4tech)
//
//  Permission is hereby granted, free of charge, to any person obtaining a copy
//  of this software and associated documentation files (the "Software"), to deal
//  in the Software without restriction, including without limitation the rights
//  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
//  copies of the Software, and to permit persons to whom the Software is
//  furnished to do so, subject to the following conditions:
//
//  The above copyright notice and this permission notice shall be included in
//  all copies or substantial portions of the Software.
//
//  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
//  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
//  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
//  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
//  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
//  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
//  THE SOFTWARE.
//

import UIKit

public protocol DigitEntryViewDelegate: AnyObject {
    func digitsDidFinish(_ digitEntryView: DigitEntryView)
    func digitsDidChange(_ digitEntryView: DigitEntryView)
}

public extension DigitEntryViewDelegate {
    func digitsDidChange(_: DigitEntryView) {}
}

public class DigitEntryView: UIView {
    public enum DigitCornerStyle: Equatable {
        case circle, radius(CGFloat), line
    }
    
    private lazy var stackView: UIStackView = {
        let view = UIStackView()
        view.spacing = spacing
        view.axis = .horizontal
        view.alignment = .center
        view.distribution = .equalSpacing
        view.isUserInteractionEnabled = false
        view.semanticContentAttribute = .forceLeftToRight
        view.translatesAutoresizingMaskIntoConstraints = false
        return view
    }()
    
    private lazy var textField: UITextField = {
        let textField = UITextField()
        textField.alpha = 0
        textField.borderStyle = .none
        if #available(iOS 12.0, *) {
            textField.textContentType = .oneTimeCode
        }
        textField.keyboardType = .asciiCapableNumberPad
        textField.translatesAutoresizingMaskIntoConstraints = false
        textField.delegate = self
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(textFieldDidChange(notification:)),
            name: UITextField.textDidChangeNotification,
            object: textField
        )
        return textField
    }()
    
    public var numberOfDigits: Int = 6 {
        didSet {
            setupLabels()
        }
    }
    
    public var digitFont: UIFont = .systemFont(ofSize: 17) {
        didSet {
            labels.forEach { $0.font = digitFont }
        }
    }
    
    public var digitBorderColor: UIColor = UIColor.lightGray.withAlphaComponent(0.5) {
        didSet {
            labels.forEach { $0.layer.borderColor = digitBorderColor.cgColor }
        }
    }
    
    public var nextDigitBorderColor: UIColor = .blue {
        didSet {
            updateLabels()
        }
    }
    
    public var digitColor: UIColor = .black {
        didSet {
            labels.forEach { $0.textColor = digitColor }
        }
    }
    
    public var digitBackgroundColor: UIColor = .blue {
        didSet {
            labels.forEach { $0.backgroundColor = digitBackgroundColor }
        }
    }
    
    public var digitBorderWidth: CGFloat = 1 {
        didSet {
            labels.forEach { $0.layer.borderWidth = digitBorderWidth }
        }
    }
    
    public var digitCornerStyle: DigitCornerStyle = .radius(15) {
        didSet {
            setupLabels()
        }
    }
    
    private var labels = [UILabel]() {
        didSet {
            oldValue.forEach { $0.removeFromSuperview() }
            labels.forEach { stackView.addArrangedSubview($0) }
        }
    }
    
    private var lines = [UIView]()
    
    private var spacing: CGFloat = 16 {
        didSet { stackView.spacing = spacing }
    }
    
    public var text: String {
        get { textField.text ?? "" }
        set {
            textField.text = newValue
            updateLabels()
        }
    }
    
    public weak var delegate: DigitEntryViewDelegate?
    
    public override init(frame: CGRect) {
        super.init(frame: frame)
        commonInit()
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
        commonInit()
    }
    
    deinit {
        NotificationCenter.default.removeObserver(self, name: UITextField.textDidChangeNotification, object: textField)
    }
    
    private func commonInit() {
        addSubview(textField)
        addSubview(stackView)
        
        NSLayoutConstraint.activate([
            textField.topAnchor.constraint(equalTo: topAnchor),
            textField.leadingAnchor.constraint(equalTo: leadingAnchor),
            textField.trailingAnchor.constraint(equalTo: trailingAnchor),
            textField.bottomAnchor.constraint(equalTo: bottomAnchor),
            
            stackView.topAnchor.constraint(equalTo: topAnchor),
            stackView.leadingAnchor.constraint(equalTo: leadingAnchor),
            stackView.trailingAnchor.constraint(equalTo: trailingAnchor),
            stackView.bottomAnchor.constraint(equalTo: bottomAnchor)
        ])
        
        setupLabels()
        
        addGestureRecognizer(UITapGestureRecognizer(target: self, action: #selector(becomeFirstResponder)))
    }
    
    private func setupLabels() {
        stackView.alignment = digitCornerStyle == .circle ? .center : .fill
        stackView.distribution = digitCornerStyle == .circle ? .equalSpacing : .fillEqually
        
        lines.forEach { $0.removeFromSuperview() }
        lines.removeAll()
        
        labels = (1...numberOfDigits).map { index in
            let label = UILabel()
            label.textAlignment = .center
            label.font = digitFont
            label.textColor = digitColor
            label.backgroundColor = digitBackgroundColor
            label.layer.allowsEdgeAntialiasing = true
            label.layer.borderWidth = digitBorderWidth
            label.layer.borderColor = digitBorderColor.cgColor
            label.clipsToBounds = true
            if index == 1 { label.layer.borderColor = nextDigitBorderColor.cgColor }
            label.translatesAutoresizingMaskIntoConstraints = false
            
            if digitCornerStyle == .line {
                label.layer.borderWidth = 0
                label.layer.borderColor = UIColor.clear.cgColor
                
                let line = UIView()
                line.backgroundColor = index == 1 ? nextDigitBorderColor : digitBorderColor
                lines.append(line)
                self.addSubview(line)
            }
            
            return label
        }
        
        if digitCornerStyle == .circle {
            let widthFactor = CGFloat(1.0) / CGFloat(numberOfDigits)
            labels.forEach {
                NSLayoutConstraint.activate([
                    $0.widthAnchor.constraint(equalTo: $0.heightAnchor),
                    $0.heightAnchor.constraint(equalTo: stackView.widthAnchor, multiplier: widthFactor, constant: -spacing)
                ])
            }
        }
    }
    
    public override func layoutSubviews() {
        super.layoutSubviews()
        labels.forEach {
            $0.layoutIfNeeded()
            switch digitCornerStyle {
            case .circle:
                $0.layer.cornerRadius = $0.bounds.width / 2
            case .radius(let value):
                $0.layer.cornerRadius = value
            case .line:
                for (index, label) in labels.enumerated() {
                    lines[index].layoutIfNeeded()
                    lines[index].frame = CGRect(x: label.frame.minX, y: frame.height - digitBorderWidth, width: label.frame.width, height: digitBorderWidth)
                }
            }
        }
    }
    
    @discardableResult
    public override func becomeFirstResponder() -> Bool {
        return textField.becomeFirstResponder()
    }
    
    @discardableResult
    public override func resignFirstResponder() -> Bool {
        return textField.resignFirstResponder()
    }
}

extension DigitEntryView: UITextFieldDelegate {
    @objc private func textFieldDidChange(notification: NSNotification) {
        guard let textField = notification.object as? UITextField, textField == self.textField else {
            return
        }
        updateLabels()
    }
    
    private func updateLabels() {
        guard !labels.isEmpty else { return }
        
        labels.forEach {
            $0.text = ""
            $0.layer.borderColor = digitBorderColor.cgColor
        }
        
        if digitCornerStyle == .line {
            lines.forEach {
                $0.backgroundColor = digitBorderColor
            }
        }
        
        text.enumerated().forEach { index, character in
            labels[index].text = "●"
            labels[index].textColor = nextDigitBorderColor
        }
        
        if text.isEmpty {
            if digitCornerStyle == .line {
                lines[0].backgroundColor = nextDigitBorderColor
            } else {
                labels[0].layer.borderColor = nextDigitBorderColor.cgColor
            }
        } else if text.count < numberOfDigits {
            if digitCornerStyle == .line {
                lines[text.count].backgroundColor = nextDigitBorderColor
            } else {
                labels[text.count].layer.borderColor = nextDigitBorderColor.cgColor
            }
        }
        
        if text.count == numberOfDigits {
            delegate?.digitsDidFinish(self)
        }
        
        delegate?.digitsDidChange(self)
    }
    
    public func textField(_ textField: UITextField, shouldChangeCharactersIn _: NSRange, replacementString string: String) -> Bool {
        return string.isEmpty || textField.text!.count < numberOfDigits
    }
}
