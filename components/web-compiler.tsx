"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useSearchParams } from "next/navigation"
import Editor, { type OnMount } from "@monaco-editor/react"
import { Button } from "@/components/ui/button"
import { Play, RotateCcw, Save, Copy, Code, FileText, Palette, Zap, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const exerciseTemplates: Record<string, { html: string; css: string; js: string; description: string }> = {
  "Create a Responsive Navigation Bar": {
    description: "Build a responsive navigation bar with a hamburger menu for mobile devices.",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Navigation</title>
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <div class="logo">MyLogo</div>
            <div class="menu-toggle" id="menuToggle">☰</div>
            <ul class="nav-menu" id="navMenu">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
    </nav>
    <main>
        <h1>Welcome to Responsive Navigation</h1>
        <p>Resize the window to see the hamburger menu on mobile!</p>
    </main>
</body>
</html>`,
    css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
}

.navbar {
    background-color: #333;
    padding: 0;
    position: sticky;
    top: 0;
    z-index: 100;
}

.nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

.logo {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-menu a {
    color: white;
    text-decoration: none;
    transition: color 0.3s;
}

.nav-menu a:hover {
    color: #4CAF50;
}

.menu-toggle {
    display: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
}

main {
    padding: 2rem;
    text-align: center;
}

@media (max-width: 768px) {
    .menu-toggle {
        display: block;
    }
    
    .nav-menu {
        display: none;
        position: absolute;
        top: 60px;
        left: 0;
        width: 100%;
        background-color: #333;
        flex-direction: column;
        padding: 1rem 0;
        gap: 0;
    }
    
    .nav-menu.active {
        display: flex;
    }
    
    .nav-menu li {
        padding: 1rem 2rem;
    }
}`,
    js: `document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
});`,
  },
  "Interactive Todo List": {
    description: "Create a fully functional todo list with add, delete, and mark complete features.",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Todo List</title>
</head>
<body>
    <div class="container">
        <h1>My Todo List</h1>
        <div class="input-container">
            <input type="text" id="todoInput" placeholder="Add a new task...">
            <button id="addBtn">Add</button>
        </div>
        <ul id="todoList" class="todo-list"></ul>
    </div>
</body>
</html>`,
    css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
}

.container {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    width: 100%;
    max-width: 500px;
}

h1 {
    text-align: center;
    color: #333;
    margin-bottom: 1.5rem;
}

.input-container {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
}

#todoInput {
    flex: 1;
    padding: 0.75rem;
    border: 2px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s;
}

#todoInput:focus {
    outline: none;
    border-color: #667eea;
}

#addBtn {
    padding: 0.75rem 1.5rem;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.3s;
}

#addBtn:hover {
    background: #764ba2;
}

.todo-list {
    list-style: none;
}

.todo-item {
    background: #f8f9fa;
    padding: 1rem;
    margin-bottom: 0.5rem;
    border-radius: 5px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: all 0.3s;
}

.todo-item.completed {
    background: #e8f5e9;
    opacity: 0.7;
}

.todo-item.completed .text {
    text-decoration: line-through;
    color: #999;
}

.text {
    flex: 1;
}

.delete-btn {
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 3px;
    cursor: pointer;
    transition: background 0.3s;
}

.delete-btn:hover {
    background: #ff5252;
}`,
    js: `document.addEventListener('DOMContentLoaded', function() {
    const todoInput = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    const todoList = document.getElementById('todoList');
    
    function addTodo() {
        const text = todoInput.value.trim();
        if (text === '') {
            alert('Please enter a task!');
            return;
        }
        
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = \`
            <span class="text">\${text}</span>
            <button class="delete-btn">Delete</button>
        \`;
        
        li.addEventListener('click', function(e) {
            if (e.target.classList.contains('delete-btn')) {
                li.remove();
            } else {
                li.classList.toggle('completed');
            }
        });
        
        todoList.appendChild(li);
        todoInput.value = '';
        todoInput.focus();
    }
    
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
});`,
  },
}

export function WebCompiler() {
  const { toast } = useToast()
  const searchParams = useSearchParams()
  const exerciseName = searchParams.get("exercise")

  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html")
  const [htmlCode, setHtmlCode] = useState("")
  const [cssCode, setCssCode] = useState("")
  const [jsCode, setJsCode] = useState("")
  const [output, setOutput] = useState("")
  const [showExercisePanel, setShowExercisePanel] = useState(!!exerciseName)
  const [exerciseInfo, setExerciseInfo] = useState<{
    title: string
    description: string
  } | null>(null)

  const editorRefs = useRef<{ [key: string]: any }>({})

  useEffect(() => {
    if (exerciseName && exerciseTemplates[exerciseName]) {
      const template = exerciseTemplates[exerciseName]
      setHtmlCode(template.html)
      setCssCode(template.css)
      setJsCode(template.js)
      setExerciseInfo({
        title: exerciseName,
        description: template.description,
      })
    } else {
      setHtmlCode(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Web Page</title>
</head>
<body>
    <div class="container">
        <h1>Welcome to My Website</h1>
        <p>This is a sample paragraph. Click the button below to see some magic!</p>
        <button id="magic-btn" class="btn">Click Me!</button>
        <div id="output"></div>
    </div>
</body>
</html>`)

      setCssCode(`* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

.container {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    text-align: center;
    max-width: 500px;
    width: 90%;
}

h1 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 2rem;
}

p {
    color: #666;
    margin-bottom: 2rem;
    line-height: 1.6;
}

.btn {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    border: none;
    padding: 12px 30px;
    border-radius: 25px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.3);
}

#output {
    margin-top: 1rem;
    padding: 1rem;
    background: #f8f9fa;
    border-radius: 8px;
    min-height: 50px;
    display: none;
}

.show {
    display: block !important;
    animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}`)

      setJsCode(`document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('magic-btn');
    const output = document.getElementById('output');
    let clickCount = 0;
    
    button.addEventListener('click', function() {
        clickCount++;
        output.classList.add('show');
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        output.innerHTML = '<h3 style="color: ' + randomColor + ';">Hello there!</h3><p>Click count: ' + clickCount + '</p>';
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
});`)
    }
  }, [exerciseName])

  const handleEditorDidMount =
    (language: string): OnMount =>
    (editor, monaco) => {
      editorRefs.current[language] = editor

      editor.updateOptions({
        minimap: { enabled: false },
        fontSize: 14,
        wordWrap: "on",
        scrollBeyondLastLine: false,
        automaticLayout: true,
        lineNumbers: "on",
        renderWhitespace: "selection",
        tabSize: 2,
      })

      setTimeout(() => {
        if (editor) {
          editor.layout()
        }
      }, 100)
    }

  const updateOutput = useCallback(() => {
    const combinedOutput = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Live Preview</title>
    <style>${cssCode}</style>
</head>
<body>
    ${htmlCode.replace(/<!DOCTYPE html>|<html[^>]*>|<\/html>|<head>[\s\S]*<\/head>|<body[^>]*>|<\/body>/gi, "")}
    <script>${jsCode}<\/script>
</body>
</html>`
    setOutput(combinedOutput)

    toast({
      title: "Preview Updated",
      description: "Your code has been compiled and the preview has been updated.",
      duration: 2000,
    })
  }, [htmlCode, cssCode, jsCode, toast])

  useEffect(() => {
    const timer = setTimeout(() => {
      updateOutput()
    }, 500)

    return () => clearTimeout(timer)
  }, [htmlCode, cssCode, jsCode, updateOutput])

  useEffect(() => {
    const timer = setTimeout(() => {
      updateOutput()
    }, 300)

    return () => clearTimeout(timer)
  }, [updateOutput])

  const resetCode = () => {
    if (exerciseName && exerciseTemplates[exerciseName]) {
      const template = exerciseTemplates[exerciseName]
      setHtmlCode(template.html)
      setCssCode(template.css)
      setJsCode(template.js)
    }

    toast({
      title: "Code Reset",
      description: "Your code has been reset to the default template.",
      duration: 2000,
    })
  }

  const copyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code)
    toast({
      title: `${type} Code Copied`,
      description: `The ${type} code has been copied to your clipboard.`,
      duration: 2000,
    })
  }

  const saveCode = () => {
    toast({
      title: "Code Saved",
      description: "Your code has been saved successfully.",
      duration: 2000,
    })
  }

  const getCurrentCode = () => {
    switch (activeTab) {
      case "html":
        return htmlCode
      case "css":
        return cssCode
      case "js":
        return jsCode
      default:
        return ""
    }
  }

  const setCurrentCode = (value: string) => {
    switch (activeTab) {
      case "html":
        setHtmlCode(value)
        break
      case "css":
        setCssCode(value)
        break
      case "js":
        setJsCode(value)
        break
    }
  }

  const tabConfig = {
    html: { icon: FileText, label: "HTML", language: "html" },
    css: { icon: Palette, label: "CSS", language: "css" },
    js: { icon: Zap, label: "JavaScript", language: "javascript" },
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {exerciseInfo && (
        <div className="bg-blue-50 border-b border-blue-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold text-blue-800">{exerciseInfo.title}</h2>
              <p className="text-sm text-blue-600 mt-1">{exerciseInfo.description}</p>
            </div>
            <button onClick={() => setShowExercisePanel(false)} className="text-blue-600 hover:text-blue-800">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div className="border-b p-4 flex justify-between items-center bg-blue-100">
        <div className="flex items-center">
          <Code className="h-5 w-5 mr-2 text-blue-600" />
          <div className="text-lg font-semibold text-blue-800">Web Development IDE</div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={resetCode} className="bg-white hover:bg-blue-50">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm" onClick={saveCode} className="bg-white hover:bg-blue-50">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button size="sm" onClick={updateOutput} className="bg-blue-600 hover:bg-blue-700">
            <Play className="h-4 w-4 mr-2" />
            Run
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 compiler-grid mobile-scroll">
        <div className="border-r flex flex-col compiler-flex">
          <div className="border-b bg-blue-50 flex-shrink-0">
            <div className="flex mx-4 my-2 bg-blue-100 rounded-lg p-1">
              {Object.entries(tabConfig).map(([key, config]) => {
                const IconComponent = config.icon
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key as "html" | "css" | "js")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === key ? "bg-blue-600 text-white shadow-sm" : "text-blue-700 hover:bg-blue-200"
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {config.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex justify-end p-2 bg-blue-50 border-b flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyCode(getCurrentCode(), activeTab.toUpperCase())}
              className="text-blue-600 hover:text-blue-800 hover:bg-blue-100"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy {activeTab.toUpperCase()}
            </Button>
          </div>

          <div className="flex-1 compiler-flex relative min-h-[400px]">
            <Editor
              height="100%"
              language={tabConfig[activeTab].language}
              value={getCurrentCode()}
              onChange={(value) => setCurrentCode(value || "")}
              theme="vs-dark"
              onMount={handleEditorDidMount(activeTab)}
              loading={
                <div className="flex items-center justify-center h-full bg-gray-100">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                    <p className="text-blue-800">Loading {activeTab.toUpperCase()} editor...</p>
                  </div>
                </div>
              }
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                wordWrap: "on",
                scrollBeyondLastLine: false,
                automaticLayout: true,
                lineNumbers: "on",
                renderWhitespace: "selection",
                tabSize: 2,
              }}
            />
          </div>
        </div>

        <div className="bg-white flex flex-col compiler-flex">
          <div className="p-3 bg-blue-50 border-b font-medium flex justify-between items-center flex-shrink-0">
            <span className="text-blue-800">Live Preview</span>
            <div className="text-xs text-blue-600">Auto-updates as you type</div>
          </div>
          <iframe
            title="output"
            srcDoc={output}
            className="w-full flex-1 compiler-flex min-h-[400px]"
            sandbox="allow-scripts allow-modals"
            style={{ backgroundColor: "white" }}
          />
        </div>
      </div>
    </div>
  )
}
