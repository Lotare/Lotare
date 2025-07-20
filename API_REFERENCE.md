# Chat Interface CSS API Reference

## Table of Contents

1. [CSS Selectors Overview](#css-selectors-overview)
2. [Container Components](#container-components)
3. [Layout Components](#layout-components)
4. [Interactive Components](#interactive-components)
5. [Property Reference](#property-reference)
6. [Selector Specificity](#selector-specificity)
7. [Inheritance Rules](#inheritance-rules)

## CSS Selectors Overview

The chat interface uses ID selectors for all main components to ensure high specificity and avoid conflicts with other styles.

| Selector | Type | Purpose | Dependencies |
|----------|------|---------|-------------|
| `#chat-container` | Container | Root wrapper | None |
| `#chat-window` | Layout | Content area | Must be inside `#chat-container` |
| `#chat-header` | Component | Title bar | Should be sibling of `#chat-window` |
| `#chat-messages` | Layout | Message display area | Must be inside `#chat-window` |
| `#chat-input` | Layout | Input wrapper | Must be inside `#chat-window` |
| `#chat-message` | Component | Text input field | Should be inside `#chat-input` |
| `#chat-send` | Component | Send button | Should be sibling of `#chat-message` |

## Container Components

### `#chat-container`

**Type**: Primary Container  
**CSS Specificity**: 100 (ID selector)

#### Properties

| Property | Value | Purpose | Modifiable |
|----------|-------|---------|------------|
| `width` | `300px` | Fixed container width | ✅ Yes |
| `height` | `400px` | Fixed container height | ✅ Yes |
| `border` | `1px solid black` | Container border | ✅ Yes |

#### Technical Details

```css
#chat-container {
  width: 300px;
  height: 400px;
  border: 1px solid black;
}
```

**Box Model Calculation:**
- Total width: 302px (300px + 1px border left + 1px border right)
- Total height: 402px (400px + 1px border top + 1px border bottom)

**Positioning Context:**
- Creates a positioning context for child elements
- Uses default `position: static`
- Can be changed to `relative`, `absolute`, or `fixed` as needed

#### Usage Patterns

```html
<!-- Basic usage -->
<div id="chat-container">
  <!-- All chat components go here -->
</div>

<!-- With additional classes -->
<div id="chat-container" class="theme-dark">
  <!-- Chat components -->
</div>

<!-- With inline styles (not recommended) -->
<div id="chat-container" style="width: 400px;">
  <!-- Chat components -->
</div>
```

#### Common Modifications

```css
/* Responsive width */
#chat-container {
  width: min(300px, 100vw - 20px);
}

/* Rounded corners */
#chat-container {
  border-radius: 8px;
  overflow: hidden;
}

/* Shadow effect */
#chat-container {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

## Layout Components

### `#chat-window`

**Type**: Content Container  
**CSS Specificity**: 100 (ID selector)

#### Properties

| Property | Value | Purpose | Modifiable |
|----------|-------|---------|------------|
| `background-color` | `#ffffff` | Background color | ✅ Yes |
| `padding` | `10px` | Inner spacing | ✅ Yes |

#### Technical Details

```css
#chat-window {
  background-color: #ffffff;
  padding: 10px;
}
```

**Box Model Impact:**
- Content area reduced by 20px width (10px left + 10px right padding)
- Content area reduced by 20px height (10px top + 10px bottom padding)

**Layout Behavior:**
- Acts as flex container when children need flexible layout
- Provides consistent spacing for all child elements

### `#chat-messages`

**Type**: Scrollable Container  
**CSS Specificity**: 100 (ID selector)

#### Properties

| Property | Value | Purpose | Modifiable |
|----------|-------|---------|------------|
| `height` | `250px` | Fixed scroll area height | ✅ Yes |
| `overflow-y` | `scroll` | Vertical scrolling | ✅ Yes |

#### Technical Details

```css
#chat-messages {
  height: 250px;
  overflow-y: scroll;
}
```

**Scrolling Behavior:**
- Always shows vertical scrollbar (even when content fits)
- Horizontal content wraps by default
- Can be changed to `overflow-y: auto` to hide scrollbar when not needed

#### Scroll Management

```javascript
// Auto-scroll to bottom
const messagesContainer = document.getElementById('chat-messages');
messagesContainer.scrollTop = messagesContainer.scrollHeight;

// Check if user is at bottom
const isAtBottom = messagesContainer.scrollTop + messagesContainer.clientHeight >= messagesContainer.scrollHeight - 5;

// Smooth scroll to bottom
messagesContainer.scrollTo({
  top: messagesContainer.scrollHeight,
  behavior: 'smooth'
});
```

## Interactive Components

### `#chat-message`

**Type**: Input Field  
**CSS Specificity**: 100 (ID selector)

#### Properties

| Property | Value | Purpose | Modifiable |
|----------|-------|---------|------------|
| `width` | `100%` | Full container width | ✅ Yes |
| `height` | `20px` | Fixed input height | ✅ Yes |

#### Technical Details

```css
#chat-message {
  width: 100%;
  height: 20px;
}
```

**Input Behavior:**
- Inherits font family from parent or browser default
- No explicit border styling (uses browser default)
- Box-sizing defaults to `content-box`

#### Enhancement Suggestions

```css
/* Improved input styling */
#chat-message {
  width: 100%;
  height: 20px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

/* Focus state */
#chat-message:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}
```

### `#chat-send`

**Type**: Button  
**CSS Specificity**: 100 (ID selector)

#### Properties

| Property | Value | Purpose | Modifiable |
|----------|-------|---------|------------|
| `background-color` | `#000000` | Button background | ✅ Yes |
| `color` | `#ffffff` | Text color | ✅ Yes |
| `padding` | `10px` | Button padding | ✅ Yes |

#### Technical Details

```css
#chat-send {
  background-color: #000000;
  color: #ffffff;
  padding: 10px;
}
```

**Button Behavior:**
- No explicit border (uses browser default)
- Cursor changes to pointer on hover (browser default)
- Can receive keyboard focus

#### State Enhancements

```css
/* Hover state */
#chat-send:hover {
  background-color: #333333;
  cursor: pointer;
}

/* Active state */
#chat-send:active {
  background-color: #666666;
}

/* Disabled state */
#chat-send:disabled {
  background-color: #cccccc;
  color: #666666;
  cursor: not-allowed;
}

/* Focus state */
#chat-send:focus {
  outline: 2px solid #007bff;
  outline-offset: 2px;
}
```

## Property Reference

### Color Properties

| Selector | Property | Value | Color Space | Hex Alternative |
|----------|----------|-------|-------------|-----------------|
| `#chat-window` | `background-color` | `#ffffff` | RGB | `rgb(255, 255, 255)` |
| `#chat-header` | `background-color` | `#000000` | RGB | `rgb(0, 0, 0)` |
| `#chat-header` | `color` | `#ffffff` | RGB | `rgb(255, 255, 255)` |
| `#chat-send` | `background-color` | `#000000` | RGB | `rgb(0, 0, 0)` |
| `#chat-send` | `color` | `#ffffff` | RGB | `rgb(255, 255, 255)` |

### Dimensional Properties

| Selector | Property | Value | Unit Type | Responsive |
|----------|----------|-------|-----------|------------|
| `#chat-container` | `width` | `300px` | Absolute | ❌ No |
| `#chat-container` | `height` | `400px` | Absolute | ❌ No |
| `#chat-messages` | `height` | `250px` | Absolute | ❌ No |
| `#chat-message` | `height` | `20px` | Absolute | ❌ No |
| `#chat-input` | `width` | `100%` | Relative | ✅ Yes |
| `#chat-message` | `width` | `100%` | Relative | ✅ Yes |

### Spacing Properties

| Selector | Property | Value | Direction | Box Model |
|----------|----------|-------|-----------|-----------|
| `#chat-window` | `padding` | `10px` | All sides | Inner spacing |
| `#chat-header` | `padding` | `10px` | All sides | Inner spacing |
| `#chat-send` | `padding` | `10px` | All sides | Inner spacing |

### Border Properties

| Selector | Property | Width | Style | Color |
|----------|----------|-------|-------|-------|
| `#chat-container` | `border` | `1px` | `solid` | `black` |

## Selector Specificity

All selectors in this CSS use ID selectors with a specificity of 100:

```
#chat-container    → 0,1,0,0 = 100
#chat-window       → 0,1,0,0 = 100  
#chat-header       → 0,1,0,0 = 100
#chat-messages     → 0,1,0,0 = 100
#chat-input        → 0,1,0,0 = 100
#chat-message      → 0,1,0,0 = 100
#chat-send         → 0,1,0,0 = 100
```

### Override Examples

To override these styles, you have several options:

```css
/* Higher specificity with additional selector */
body #chat-container { width: 400px; }          /* Specificity: 101 */

/* Same specificity, declared later */
#chat-container { width: 400px; }               /* Specificity: 100 */

/* Using !important (not recommended) */
.chat-large #chat-container { width: 400px !important; }

/* Class-based override (lower specificity, won't work) */
.wide-chat { width: 400px; }                    /* Specificity: 10 */
```

## Inheritance Rules

### Inherited Properties

These properties will be inherited by child elements:

- `color` (from `#chat-header` and `#chat-send`)
- `font-family` (browser default, inherited by all text)
- `font-size` (browser default, inherited by all text)
- `line-height` (browser default, inherited by all text)

### Non-Inherited Properties

These properties only apply to their specific elements:

- `background-color`
- `padding`
- `margin`
- `border`
- `width`
- `height`
- `overflow-y`

### Inheritance Control

```css
/* Force inheritance */
#chat-message {
  color: inherit;          /* Inherits from parent */
  font-family: inherit;    /* Inherits from parent */
}

/* Prevent inheritance */
#chat-window {
  color: initial;          /* Uses browser default */
  font-size: unset;        /* Removes any set value */
}
```

## Performance Considerations

### Efficient Selectors

All selectors are ID-based, which are the most efficient:

1. **ID selectors** (current): Fastest lookup
2. **Class selectors**: Good performance
3. **Tag selectors**: Slower for large DOM
4. **Descendant selectors**: Slowest

### Reflow/Repaint Impact

| Property Changes | Triggers Reflow | Triggers Repaint | Performance Impact |
|------------------|-----------------|------------------|-------------------|
| `width`, `height` | ✅ Yes | ✅ Yes | High |
| `padding`, `margin` | ✅ Yes | ✅ Yes | High |
| `color`, `background-color` | ❌ No | ✅ Yes | Medium |
| `transform`, `opacity` | ❌ No | ❌ No | Low |

### Optimization Recommendations

```css
/* Use transform for size changes */
#chat-container {
  transform: scale(1.2);           /* Better than changing width/height */
}

/* Use opacity for show/hide */
#chat-messages {
  opacity: 0;                      /* Better than display: none for animations */
}

/* Use will-change for animations */
#chat-container {
  will-change: transform;          /* Optimize for transform animations */
}
```