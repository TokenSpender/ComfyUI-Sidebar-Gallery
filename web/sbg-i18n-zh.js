/**
 * ComfyUI-Sidebar-Gallery 轻量级中文汉化补丁（零侵入版）
 *
 * 使用方法：
 *   将本文件放入 `ComfyUI/custom_nodes/ComfyUI-Sidebar-Gallery/web/` 目录，
 *   重启 ComfyUI 或强制刷新浏览器页面即可生效。
 *
 * 临时关闭/开启（在浏览器控制台执行后刷新）：
 *   localStorage.setItem("SBG.LocaleZh", "0")  // 切回英文
 *   localStorage.setItem("SBG.LocaleZh", "1")  // 开启中文
 */

const STORAGE_KEY = "SBG.LocaleZh";

function isEnabled() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "0") return false;
    if (saved === "1") return true;
    const comfyLocale = localStorage.getItem("Comfy.Settings.Comfy.Locale") || "";
    if (comfyLocale) return /^zh\b/i.test(comfyLocale.replace(/^"|"$/g, ""));
  } catch {
    // Fall back to browser language when storage is unavailable.
  }
  return typeof navigator !== "undefined" && /^zh\b/i.test(navigator.language || "");
}

// ---------------------------------------------------------------------------
// 1. 静态精确词典（仅匹配完整文案，避免误伤用户输入、文件名、提示词或模型名）
// ---------------------------------------------------------------------------
const EXACT = new Map([
  // 侧边栏入口与主标题
  ["Gallery", "图库"],
  ["Sidebar Gallery", "侧边栏图库"],

  // 工具栏与筛选排序
  ["All", "全部"],
  ["All folders", "全部文件夹"],
  ["Favorites", "收藏"],
  ["Images", "图片"],
  ["Videos", "视频"],
  ["Audio", "音频"],
  ["Images only", "仅图片"],
  ["Videos only", "仅视频"],
  ["Audio only", "仅音频"],
  ["Show all files", "显示全部文件"],
  ["Filter by media type", "按媒体类型筛选"],
  ["Sort order", "排序方式"],
  ["Created ↓", "创建时间 ↓"],
  ["Created ↑", "创建时间 ↑"],
  ["Modified ↓", "修改时间 ↓"],
  ["Modified ↑", "修改时间 ↑"],
  ["Name ↑", "名称 ↑"],
  ["Name ↓", "名称 ↓"],
  ["Size ↓", "大小 ↓"],
  ["Size ↑", "大小 ↑"],
  ["Refresh (scan for changes)", "刷新（扫描变更）"],
  ["Gallery settings", "图库设置"],
  ["Files shown out of all files in this root", "当前显示的与该根目录下的总文件数"],
  ["Browse folders", "浏览文件夹"],
  ["Filter folders", "筛选文件夹"],
  ["Filter folders…", "筛选文件夹…"],
  ["Include files from subfolders", "包含子文件夹中的文件"],
  ["All folders, or only the files directly in this root while files from subfolders are not included", "全部文件夹，或在未勾选包含子文件夹时仅显示根目录直接文件"],
  ["Roots", "根目录"],
  ["Switch root", "切换根目录"],
  ["No favorites in this root yet", "当前根目录暂无收藏"],

  // 搜索栏
  ["Search… (name: for file names only)", "搜索…（输入 name: 仅搜索文件名）"],
  ["Clear search", "清空搜索"],
  ["AND", "且"],
  ["OR", "或"],
  ["Match all tags (AND) or any tag (OR)", "匹配全部标签（且）或任意标签（或）"],
  ["Save current search…", "保存当前搜索…"],
  ["Name this search", "为该搜索命名"],
  ["Remove tag", "移除标签"],
  ["Suggestions", "搜索建议"],
  ["Search for files that have this field", "搜索包含该字段的文件"],
  ["To search a value in a specific widget/node/etc, type it with a prefix (e.g. cfg:1). To exclude a value from a search, add a minus sign before it (e.g. -euler).", "如需按特定组件/节点字段搜索，请加前缀（如 cfg:1）；如需排除某值，在前面加减号（如 -euler）。"],

  // 灯箱与对比模式
  ["Lightbox", "灯箱"],
  ["Download", "下载"],
  ["Download file", "下载文件"],
  ["Load Workflow", "加载工作流"],
  ["Load workflow into ComfyUI", "将工作流加载到 ComfyUI"],
  ["Copy Prompt", "复制提示词"],
  ["Copy positive prompt", "复制正向提示词"],
  ["Copy the positive prompt", "复制正向提示词"],
  ["Copy Workflow", "复制工作流"],
  ["Copy workflow JSON", "复制工作流 JSON"],
  ["Compare", "对比"],
  ["Compare with another file", "与另一文件对比"],
  ["Favorite", "收藏"],
  ["Unfavorite", "取消收藏"],
  ["Delete", "删除"],
  ["Delete?", "确认删除？"],
  ["Remove?", "确认移除？"],
  ["Overwrite?", "确认覆盖？"],
  ["Sure?", "确定？"],
  ["Close", "关闭"],
  ["Close lightbox", "关闭灯箱"],
  ["Close Lightbox", "关闭灯箱"],
  ["Close settings", "关闭设置"],
  ["Previous file", "上一个文件"],
  ["Next file", "下一个文件"],
  ["Previous", "上一个"],
  ["Next", "下一个"],
  ["Fullscreen", "全屏"],
  ["Play or pause (Space)", "播放或暂停（空格）"],
  ["Volume", "音量"],
  ["Mute", "静音"],
  ["Generated", "生成结果"],
  ["Source Image", "源图像"],
  ["Source Audio", "源音频"],
  ["Source Media", "源媒体"],
  ["CURRENT", "当前"],
  ["COMPARED", "对比项"],
  ["SAME", "相同"],
  ["CHANGED", "已变更"],
  ["■ Same", "■ 相同"],
  ["■ Changed", "■ 已变更"],
  ["Loading…", "加载中…"],
  ["Loading metadata…", "正在加载元数据…"],
  ["Loading sample metadata…", "正在加载示例元数据…"],
  ["Loading source metadata…", "正在加载源文件元数据…"],
  ["No metadata found for this source file", "未找到该源文件的元数据"],
  ["Compare needs at least two files.", "对比模式至少需要两个文件。"],

  // 默认元数据分组标题（仅翻译展示文本，不影响内部 path/id）
  ["File Info", "文件信息"],
  ["Models", "模型"],
  ["Positive Prompt", "正向提示词"],
  ["Negative Prompt", "负向提示词"],
  ["Original Prompt (pre-enhance)", "原始提示词（增强前）"],
  ["Prompts", "提示词"],
  ["Track", "音轨"],
  ["Tags", "标签"],
  ["Lyrics", "歌词"],
  ["Sampling", "采样参数"],
  ["LoRAs", "LoRA 模型"],
  ["ControlNet", "ControlNet"],
  ["ADetailer", "ADetailer"],
  ["Upscaling", "放大"],
  ["Interpolation", "补帧"],
  ["MMAudio", "MMAudio"],
  ["Extra Metadata", "附加元数据"],
  ["Workflow Nodes", "工作流节点"],
  ["Raw Metadata", "原始元数据"],

  // 设置面板导航与通用控件
  ["Settings", "设置"],
  ["Settings sections", "设置分类"],
  ["Search settings", "搜索设置"],
  ["Search settings…", "搜索设置…"],
  ["Search does not cover this tab.", "搜索不包含此标签页。"],
  ["Metadata", "元数据布局"],
  ["Theme", "主题"],
  ["Appearance", "外观"],
  ["Presets", "预设"],
  ["Keybindings", "快捷键"],
  ["General", "常规"],
  ["Diagnostics", "诊断"],
  ["Help", "帮助"],
  ["Save", "保存"],
  ["Cancel", "取消"],
  ["Reset", "重置"],
  ["Reset to default", "恢复默认"],
  ["Rename", "重命名"],
  ["Remove", "移除"],
  ["Load", "加载"],
  ["Import", "导入"],
  ["Export", "导出"],
  ["Restore", "还原"],
  ["Undo", "撤销"],
  ["Copy", "复制"],
  ["Copied", "已复制"],
  ["Replaced", "已替换"],
  ["Saved", "已保存"],
  ["Dismiss", "关闭"],
  ["Try again", "重试"],
  ["Trying…", "正在重试…"],
  ["+ Add", "+ 添加"],
  ["+ Add section", "+ 添加分组"],
  ["+ Add tab", "+ 添加标签页"],
  ["+ Add field", "+ 添加字段"],
  ["Other", "其他"],
  ["Custom", "自定义"],
  ["Always", "始终"],
  ["Auto", "自动"],

  // 外观设置（Appearance）
  ["Grid", "网格"],
  ["Cards", "卡片"],
  ["Toolbar", "工具栏"],
  ["Card tooltip", "卡片悬停提示"],
  ["Lightbox buttons", "灯箱按钮"],
  ["Lightbox Buttons", "灯箱按钮"],
  ["Card menu", "卡片右键菜单"],
  ["Card Menu Items", "卡片右键菜单项"],
  ["File and model names", "文件名与模型名"],
  ["Thumbnail Size (px)", "缩略图尺寸 (px)"],
  ["Thumbnails Per Row", "每行缩略图数量"],
  ["Thumbnail Shape", "缩略图形状"],
  ["Square", "正方形"],
  ["Aspect ratio", "保持纵横比"],
  ["Card Style", "卡片样式"],
  ["Boxed", "边框卡片"],
  ["Picture with one line", "图片 + 单行信息"],
  ["Picture only", "仅图片"],
  ["Hover Animation", "悬停动效"],
  ["Toolbar Layout", "工具栏布局"],
  ["Count at bottom", "计数显示在底部"],
  ["Count in search bar", "计数显示在搜索栏"],
  ["Filters in search bar", "筛选项显示在搜索栏"],
  ["Roots in Folder Dropdown", "在文件夹下拉中显示根目录"],
  ["Suggestion Rows", "搜索建议行数"],
  ["Show Filename", "显示文件名"],
  ["Show File Size", "显示文件大小"],
  ["Show Modified Date", "显示修改日期"],
  ["Filename Display", "文件名显示方式"],
  ["Model Display", "模型名显示方式"],
  ["Name only", "仅名称"],
  ["Name with folder path", "名称含文件夹路径"],
  ["How wide a thumbnail should be, from 64 to 256, which decides how many fit in a row. They stretch to fill the row. Used only when Thumbnails Per Row is Auto.", "缩略图宽度（64~256 像素），决定每行排布数量并自动撑满整行。仅在“每行缩略图数量”为“自动”时生效。"],
  ["Auto fits as many as Thumbnail Size allows. A number puts exactly that many in each row, sized to fill the width.", "“自动”会根据缩略图尺寸自适应列数；指定数字则会每行固定显示对应数量并撑满宽度。"],
  ["Square crops each thumbnail to a square. Aspect ratio keeps each picture's shape where it can, trimming very wide or very tall ones.", "“正方形”会将缩略图裁剪为方形；“保持纵横比”尽量保留原图比例，仅裁剪极端宽/高图。"],
  ["How each file shows in the grid. Boxed shows the picture in a bordered card with the name, size and date under it. Picture with one line shows the name and date on one line under the picture. Picture only shows the name, size and date over the picture when you hover it.", "网格中每个文件的显示样式：“边框卡片”在下方展示名称、大小与日期；“图片 + 单行信息”在下方单行展示名称与日期；“仅图片”在悬停时叠加显示信息。"],
  ["Lift the card and zoom its picture a little while the pointer is on it. Applies right away.", "鼠标悬停时轻微抬起卡片并放大图片，立即生效。"],
  ["Where the file count and the filter buttons are shown.", "文件数量统计与筛选按钮的显示位置。"],
  ["With more than one root, list the roots at the top of the folder dropdown instead of on their own button. Applies right away.", "存在多个根目录时，将其列在文件夹下拉菜单顶部而非独立按钮中，立即生效。"],
  ["How many suggestions the search bar shows before the list scrolls, from 3 to 30. Saved searches come first, then field names.", "搜索栏下拉列表在滚动前显示的建议条数（3~30）。已保存搜索优先显示，其次为字段名。"],
  ["Show the file's name when you hover a card.", "鼠标悬停在卡片上时显示文件名。"],
  ["Show the file's size when you hover a card.", "鼠标悬停在卡片上时显示文件大小。"],
  ["Show how long ago the file was modified when you hover a card, or the date for a file older than a week.", "鼠标悬停在卡片上时显示修改时间（超过一周则显示具体日期）。"],
  ["The buttons under the picture in the lightbox. Drag one to reorder it, and switch one off to hide it. Reopen the lightbox to apply.", "灯箱图片下方的操作按钮。拖动可调整顺序，关闭开关可隐藏。重新打开灯箱后生效。"],
  ["The menu that opens when you right-click a card. Drag an item to reorder it, and switch one off to hide it. With every item off, right-clicking opens the browser's own menu.", "右键点击卡片时弹出的菜单。拖动可调整顺序，关闭开关可隐藏；全部关闭时将打开浏览器默认菜单。"],
  ["Show a file's name alone, or with its folder path, in File Info.", "在“文件信息”中仅显示文件名，或连同所在文件夹路径一起显示。"],
  ["Show model and LoRA names alone, or with their folder path.", "仅显示模型与 LoRA 文件名，或连同文件夹路径一起显示。"],

  // 常规设置（General）
  ["Sorting", "排序"],
  ["Default Sort", "默认排序"],
  ["The sort order the gallery opens with. Once you pick a sort in the sort dropdown, the gallery reopens with that one until the page is refreshed.", "图库打开时的默认排序方式。在下拉框中切换排序后，刷新页面前将保持所选排序。"],
  ["Deleting", "删除"],
  ["Confirm Before Deleting", "删除前二次确认"],
  ["Delete in the lightbox or a card's right-click menu needs a second press before the file goes to the Recycle Bin or Trash. With this off, one press deletes.", "在灯箱或右键菜单中点击删除时需再次点击确认才会移入回收站；关闭后点击一次即删除。"],
  ["Lightbox zoom and pan", "灯箱缩放与平移"],
  ["Zoom and pan on the image or video in the lightbox. Pinch always zooms, and drag pans when zoomed in.", "在灯箱中缩放与平移图片或视频。双指捏合始终缩放，放大后可拖拽平移。"],
  ["Scroll Input", "滚轮输入模式"],
  ["Mouse", "鼠标"],
  ["Touchpad", "触控板"],
  ["What scrolling over the image does. With Mouse, scrolling zooms. With Touchpad, a two-finger scroll pans when zoomed in. Auto works out which one you're using.", "在图片上滚动时的行为：鼠标模式下滚动即缩放；触控板模式下放大后双指滚动用于平移；自动模式会自动识别设备。"],
  ["Zoom Direction", "缩放基准点"],
  ["Towards the cursor", "以鼠标位置为中心"],
  ["Towards the center", "以画面中心为中心"],
  ["Zoom towards the mouse cursor or towards the center of the view.", "选择缩放时向鼠标光标位置聚焦，还是向画面中心聚焦。"],
  ["Zoom Sensitivity", "缩放灵敏度"],
  ["How fast zooming is, from 0.1 to 5. 1 is the default.", "缩放速度倍率（0.1~5），默认为 1。"],
  ["Compare Zoom", "对比模式缩放"],
  ["Each side on its own", "左右两侧独立缩放"],
  ["Both sides together", "左右两侧同步缩放"],
  ["In compare, zoom and pan only the side under the cursor, or both sides together.", "在对比模式下，仅缩放平移光标所在一侧，或两侧同步缩放平移。"],
  ["Keep Zoom While Browsing", "切换文件时保持缩放"],
  ["Keep the zoom and position when you move to the next or previous file. With this off, each file opens fitted to the screen.", "切换到上一个/下一个文件时保持当前的缩放比例与位置；关闭后每次打开都会自适应屏幕。"],
  ["Lightbox metadata panel", "灯箱元数据面板"],
  ["Keep Tab While Browsing", "切换文件时保持标签页"],
  ["When you move to another file, keep the tab you're on instead of going back to Generated.", "切换到其他文件时保持当前所在标签页，而不是自动切回“生成结果”。"],
  ["Library", "媒体库"],
  ["Auto-Refresh Interval (seconds)", "自动刷新间隔（秒）"],
  ["How often the open gallery checks the disk for added, removed or renamed files. The minimum is 5, and 0 turns it off, though the gallery still checks when you come back to it. Applies right away.", "打开图库时检查磁盘新增、删除或重命名文件的周期。最小为 5 秒，设为 0 关闭定时检查（切回页面时仍会检查）。立即生效。"],
  ["Folders", "文件夹"],
  ["Extra folders to browse and index alongside ComfyUI's output folder. Paths are on the machine running ComfyUI.", "除 ComfyUI 的 output 目录外额外浏览和索引的文件夹，路径为运行 ComfyUI 的本机路径。"],
  ["Output", "Output 输出目录"],
  ["ComfyUI's output folder", "ComfyUI 默认输出文件夹"],
  ["Always included", "始终包含"],
  ["Excluded folders", "排除的文件夹"],
  ["Folder names to skip when scanning, such as thumbnails or backup. A name matches a folder at any depth, in any letter case. Changes apply on the next scan.", "扫描时要跳过的文件夹名（如 thumbnails、backup）。任意层级均会不区分大小写匹配，下次扫描生效。"],
  ["Include Hidden Folders", "包含隐藏文件夹"],
  ["Also scan folders whose names start with a dot, such as .thumbs.", "同时扫描以点号开头的隐藏文件夹（如 .thumbs）。"],
  ["No extra folders excluded.", "暂未排除其他文件夹。"],
  ["Enter a folder name to exclude", "请输入要排除的文件夹名"],
  ["Remove this folder from the gallery (files on disk are not touched)", "从图库中移除该文件夹（不会删除磁盘上的文件）"],
  ["Stop excluding this folder (its files reappear on the next scan)", "取消排除该文件夹（下次扫描时文件将重新显示）"],
  ["Performance", "性能"],
  ["Scroll Buffer (rows)", "滚动预加载行数"],
  ["How many rows of cards are built above and below what's on screen, from 1 to 30. More rows let thumbnails you haven't viewed yet load before they scroll into view, but mean more work for the browser.", "在可视区域上下额外渲染的卡片行数（1~30）。行数越多越能提前加载缩略图，但浏览器开销更大。"],
  ["Wheel Scroll Speed (%)", "滚轮滚动速度 (%)"],
  ["How far one scroll step moves the gallery, for mouse wheels and touchpads alike, from 25 to 400. 100 is the browser's normal speed. Applies right away.", "每次滚轮或触控板滚动的距离倍率（25~400），100 为浏览器默认速度，立即生效。"],

  // 主题设置（Theme）
  ["Themes", "主题列表"],
  ["Theme name", "主题名称"],
  ["Save as a theme", "另存为新主题"],
  ["Import theme", "导入主题"],
  ["Add a theme from a file", "从文件导入主题"],
  ["Show Derived Colors", "显示派生配色"],
  ["Changes below save to the selected theme as you make them. A change to a built-in theme makes a copy of it first.", "下方修改会自动保存到当前选中的主题。修改内置主题时会自动先创建一份副本。"],
  ["Computed from the five base colors unless set here", "未在此处指定时，将根据五个基础颜色自动计算"],
  ["Background", "背景色"],
  ["The gallery's background", "图库主背景色"],
  ["Surface", "表面色"],
  ["Background of cards, dropdowns and input boxes", "卡片、下拉菜单与输入框的背景色"],
  ["Border", "边框色"],
  ["Borders and dividers", "边框与分隔线颜色"],
  ["Text", "文字色"],
  ["Main text color", "主要文字颜色"],
  ["Accent", "强调色"],
  ["Primary accent color", "主强调色"],
  ["Colors", "颜色"],
  ["Color", "颜色"],
  ["Choose color", "选择颜色"],
  ["Which color", "选择配色项"],
  ["Opacity", "不透明度"],
  ["Save current color", "保存当前颜色"],

  // 预设与备份（Presets & Backups）
  ["Preset name", "预设名称"],
  ["Enter a preset name.", "请输入预设名称。"],
  ["Import a preset file", "导入预设文件"],
  ["Saves the settings, layouts, keybindings and which theme is in use.", "保存当前的设置、元数据布局、快捷键以及正在使用的主题。"],
  ["Nothing is ticked, so there is nothing to save.", "未勾选任何项目，没有可保存的内容。"],
  ["No presets yet.", "暂无预设。"],
  ["Backups", "备份"],
  ["Backup", "备份"],
  ["No backups yet.", "暂无备份。"],
  ["Current", "当前配置"],
  ["Last changed", "最后修改"],
  ["Layouts", "布局"],
  ["Presets open once ComfyUI restarts to finish the update.", "请先重启 ComfyUI 完成更新，随后即可打开预设。"],

  // 快捷键设置（Keybindings）
  ["Navigation", "导航"],
  ["Lightbox actions", "灯箱操作"],
  ["Zoom", "缩放"],
  ["Video and audio", "视频与音频"],
  ["Compare mode", "对比模式"],
  ["In compare, the Previous and Next keys change the file on the right. These change the file on the left.", "对比模式下，“上一个/下一个”快捷键切换右侧文件，下方快捷键用于切换左侧文件。"],
  ["In fullscreen video outside compare, Previous File and Next File skip a tenth of the video instead of changing the file.", "在非对比模式的全屏视频中，“上一个文件/下一个文件”会快退/快进视频总时长的十分之一。"],
  ["Click Add, then press a key or mouse button. Click the cross on a key to remove it. A tap of Escape binds Escape, and holding it cancels.", "点击“添加”后按下键盘按键或鼠标按键即可绑定；点击按键上的叉号可移除。轻按 Esc 绑定 Esc，长按 Esc 取消录入。"],
  ["Press a key or mouse button", "请按下按键或鼠标键"],
  ["Tap Escape to bind it, or hold Escape to cancel", "轻按 Esc 绑定，长按 Esc 取消"],
  ["Back to the default binding", "恢复默认快捷键"],
  ["Toggle Gallery", "开关图库"],
  ["Refresh Gallery", "刷新图库"],
  ["Previous File", "上一个文件"],
  ["Next File", "下一个文件"],
  ["Go to the previous file in the lightbox", "在灯箱中切换到上一个文件"],
  ["Go to the next file in the lightbox", "在灯箱中切换到下一个文件"],
  ["Close the lightbox, or leave fullscreen or compare first if one is on.", "关闭灯箱；若处于全屏或对比模式则先退出对应模式。"],
  ["Reset Zoom", "重置缩放"],
  ["Fit the picture back to the screen. In compare, when each side zooms on its own, the side under the cursor resets.", "使图片重新自适应屏幕。对比模式下各自独立缩放时，仅重置光标所在一侧。"],
  ["Zoom In", "放大"],
  ["Zoom in one step per press, and hold to keep zooming. Follows the Zoom Sensitivity and Zoom Direction settings.", "每按一次放大一档，按住持续放大；遵循缩放灵敏度与缩放基准点设置。"],
  ["Zoom Out", "缩小"],
  ["Zoom out one step per press, and hold to keep zooming.", "每按一次缩小一档，按住持续缩小。"],
  ["Mute or unmute the current video or audio", "静音或取消静音当前视频/音频"],
  ["Volume Up", "增大音量"],
  ["Raise the volume of the playing video or audio by a tenth, and unmute it if it was muted.", "将正在播放的视频或音频音量提高 10%，若已静音则同时取消静音。"],
  ["Volume Down", "降低音量"],
  ["Lower the volume of the playing video or audio by a tenth.", "将正在播放的视频或音频音量降低 10%。"],
  ["Add the current file to favorites, or remove it", "将当前文件加入或移出收藏"],
  ["Same as the lightbox's Delete button. A second press within two seconds confirms, unless Confirm Before Deleting is off. Does nothing while the Delete button is hidden in Appearance.", "与灯箱删除按钮功能相同。开启“删除前二次确认”时需在 2 秒内再按一次确认；在外观设置中隐藏删除按钮时此键无效。"],
  ["Frame Back", "后退一帧"],
  ["Pause the video and step back one frame. On audio, skip back 5 seconds.", "暂停视频并后退一帧；播放音频时后退 5 秒。"],
  ["Frame Forward", "前进一帧"],
  ["Pause the video and step forward one frame. On audio, skip ahead 5 seconds.", "暂停视频并前进一帧；播放音频时快进 5 秒。"],
  ["Previous File on the Left", "左侧上一个文件"],
  ["Next File on the Left", "左侧下一个文件"],
  ["Middle click", "鼠标中键"],
  ["Mouse 4", "鼠标侧键 4"],
  ["Mouse 5", "鼠标侧键 5"],

  // 元数据布局编辑器（Layout Editor）
  ["Metadata Panel layouts", "元数据面板布局"],
  ["Metadata views", "元数据视图"],
  ["Views", "视图"],
  ["Live preview", "实时预览"],
  ["All fields", "全部字段"],
  ["Fields to add", "可添加字段"],
  ["Search all fields", "搜索全部字段"],
  ["Search fields to add", "搜索要添加的字段"],
  ["Search fields…", "搜索字段…"],
  ["No fields match.", "没有匹配的字段。"],
  ["No more fields match.", "没有更多匹配的字段。"],
  ["Add a section first.", "请先添加一个分组。"],
  ["This layout has no sections.", "当前布局暂无分组。"],
  ["Nothing to preview. Add a section, or show a hidden one.", "暂无可预览内容。请添加分组或取消隐藏已有分组。"],
  ["Copy between layouts", "在布局之间复制"],
  ["Copy sections or tabs from one layout into another", "将分组或标签页从一个布局复制到另一个布局"],
  ["Select the sections or tabs to copy. If From and to are the same layout, the copies are added to it.", "选择要复制的分组或标签页。若来源与目标相同，则会追加副本。"],
  ["Copy from", "复制来源"],
  ["Copy to", "复制到"],
  ["From", "来源"],
  ["If a section or tab with the same name is already there:", "如果目标中已存在同名分组或标签页："],
  ["Replace whole layout", "替换整个布局"],
  ["Copy 0 selected", "复制已选的 0 项"],
  ["Section title", "分组标题"],
  ["Section colors", "分组配色"],
  ["Tab", "标签页"],
  ["Tabs", "标签页"],
  ["Tab name", "标签页名称"],
  ["Tab colors", "标签页配色"],
  ["Tab button color", "标签按钮配色"],
  ["Field colors", "字段配色"],
  ["Fields outside tabs", "标签页外的公共字段"],
  ["Fields shown with every tab. Drag fields here from All fields or from a tab.", "在每个标签页中都会显示的字段。可从“全部字段”或标签页中拖拽至此。"],
  ["No fields in this tab. Drag one in, or click + Add field.", "此标签页暂无字段。可拖入字段或点击“+ 添加字段”。"],
  ["Delete section", "删除分组"],
  ["Delete tab", "删除标签页"],
  ["Remove field", "移除字段"],
  ["Open or close this section", "展开或折叠此分组"],
  ["Open or close this tab", "展开或折叠此标签页"],
  ["Show this section open by default in the metadata panel", "在元数据面板中默认展开此分组"],
  ["How this section shows its fields", "此分组展示字段的样式"],
  ["How this tab shows its fields", "此标签页展示字段的样式"],
  ["How this field is shown", "此字段的展示样式"],
  ["Remove this section's tabs to use this style", "请先移除此分组的标签页再使用该样式"],
  ["Split this section into tabs, such as Initial and Enhanced. Each tab has its own fields, style and colors.", "将此分组拆分为多个标签页（如原始与增强），每个标签页拥有独立字段、样式与配色。"],
  ["Show high-noise and low-noise entries side by side, as in Wan 2.2", "并排显示高噪与低噪条目（如 Wan 2.2 工作流）"],
  ["Drag to reorder", "拖拽以排序"],
  ["Drag to move. Drop onto another section to merge it in as tabs.", "拖拽移动；拖到另一分组上可合并为标签页。"],
  ["Drag to move. Dropping it between sections makes it a section of its own.", "拖拽移动；拖到分组之间可转为独立分组。"],
  ["Drag ⋮⋮ to move a section, tab or field. Open a section to edit its fields, or add fields from All fields below.", "拖动 ⋮⋮ 可移动分组、标签页或字段。展开分组可编辑字段，也可从下方“全部字段”中添加。"],
  ["Drops here as its own section", "放到此处将成为独立分组"],
  ["Show when:", "显示条件："],
  ["Cards from:", "卡片数据源："],
  ["Auto, or loras, samplers…", "自动，或填写 loras、samplers…"],
  ["Format, such as CFG {v}", "格式，例如 CFG {v}"],
  ["No label", "无标签"],
  ["Title", "标题"],
  ["Text box", "文本框"],
  ["Read every node of this type again", "重新读取此类型的所有节点"],
  ["follows ComfyUI", "跟随 ComfyUI"],

  // 诊断设置（Diagnostics）
  ["Tools", "工具"],
  ["Refresh gallery", "刷新图库"],
  ["Refreshing…", "正在刷新…"],
  ["Rescan the root you are viewing and reload its file list", "重新扫描当前根目录并重载文件列表"],
  ["Gallery refreshed", "图库已刷新"],
  ["Rebuild index", "重建索引"],
  ["Rebuilding (0%)", "正在重建 (0%)"],
  ["Read every file's metadata again and rebuild the index", "重新读取所有文件的元数据并重建索引"],
  ["Couldn't start the rebuild: another scan is running.", "无法开始重建：已有其他扫描正在进行中。"],
  ["Cache all metadata", "缓存全部元数据"],
  ["Caching…", "正在缓存…"],
  ["Download the metadata of every file in the root you are viewing into this browser", "将当前根目录所有文件的元数据下载并缓存到浏览器"],
  ["Cache thumbnails", "缓存全部缩略图"],
  ["Download the thumbnails of every file in the root you are viewing into this browser", "将当前根目录所有文件的缩略图下载并缓存到浏览器"],
  ["Clear metadata cache", "清除元数据缓存"],
  ["Remove the metadata this browser has stored", "移除当前浏览器已缓存的元数据"],
  ["Clear thumbnail cache", "清除缩略图缓存"],
  ["Remove the thumbnails this browser has stored", "移除当前浏览器已缓存的缩略图"],
  ["Clear everything and refresh", "清除全部缓存并刷新"],
  ["Clear and refresh?", "确认清除并刷新？"],
  ["Delete every cache this browser holds for the gallery and refresh the page. The settings, presets and files are not touched.", "删除浏览器为图库保存的全部缓存并刷新页面。不会影响设置、预设与磁盘文件。"],
  ["All caches cleared. Refreshing the page.", "全部缓存已清除，正在刷新页面。"],
  ["1 thumbnail couldn't be fetched, so it wasn't cached.", "有 1 张缩略图获取失败，未能缓存。"],
  ["Index", "索引状态"],
  ["The database that lists every file and its metadata, so the gallery opens without rescanning the disk", "记录所有文件及其元数据的数据库，使图库打开时无需重新扫描磁盘"],
  ["Files indexed under this root, and when its last scan finished", "该根目录下已索引的文件数量及上次扫描完成时间"],
  ["Total", "总计"],
  ["Files indexed across every root", "所有根目录已索引的文件总数"],
  ["Missing", "缺失文件"],
  ["Files a scan could no longer find. Their details come back if the files do, and a rebuild removes any missing for more than 30 days.", "扫描时未找到的文件。若文件恢复其信息也会自动恢复；重建索引会清理缺失超过 30 天的记录。"],
  ["Database Path", "数据库路径"],
  ["Database Size", "数据库大小"],
  ["Size of the database on disk, counting the two working files SQLite keeps beside it", "数据库在磁盘上占用的总空间（含 SQLite 附带的两个工作文件）"],
  ["In Progress", "进行中"],
  ["Server thumbnails", "服务端缩略图"],
  ["Thumbnails the server makes and keeps in its .thumbs folder, shared by every browser", "服务端生成并保存在 .thumbs 目录中的缩略图，所有浏览器共享"],
  ["Count", "数量"],
  ["Size", "大小"],
  ["Browser thumbnail cache", "浏览器缩略图缓存"],
  ["Thumbnails kept in this browser so the grid shows them without asking the server", "保存在当前浏览器中的缩略图，网格加载时无需再次向服务端请求"],
  ["Cached", "已缓存"],
  ["Browser metadata cache", "浏览器元数据缓存"],
  ["Metadata kept in this browser so the lightbox opens without asking the server", "保存在当前浏览器中的元数据，打开灯箱时无需再次向服务端请求"],
  ["Stored", "已存储"],
  ["In Memory", "内存缓存"],
  ["Metadata held in memory since this page loaded", "自本页面加载以来驻留在内存中的元数据"],
  ["No thumbnails in the library yet.", "媒体库中暂无缩略图。"],

  // 索引进度提示
  ["Metadata index rebuilt", "元数据索引已重建"],
  ["Rebuilding search index…", "正在重建搜索索引…"],
  ["Search index rebuilt", "搜索索引已重建"],
  ["This scan only runs the first time a folder is indexed. After it finishes, the gallery loads instantly.", "此扫描仅在首次索引文件夹时运行；完成后图库将秒开。"],
  ["The index is being rebuilt. You can still use the gallery while it runs.", "索引正在重建中，期间你仍可正常使用图库。"],
  ["The fast search index is being rebuilt. Searching still works during the rebuild.", "快速搜索索引正在重建中，期间仍可正常搜索。"],

  // 帮助页（Help）
  ["Sidebar Gallery shows the images, videos and audio in ComfyUI's output folder and in any folders added to the gallery, along with the settings each one was made with.", "侧边栏图库用于浏览 ComfyUI 输出目录及额外添加文件夹中的图片、视频和音频，并展示每个文件的生成参数。"],
  ["Browsing", "浏览"],
  ["Searching", "搜索"],
  ["Good to know", "使用小贴士"],
  ["The lightbox", "灯箱视图"],
  ["Keys", "快捷键"],
  ["Settings worth knowing", "实用设置说明"],
  ["What it reads", "支持的格式与来源"],
  ["When something looks wrong", "常见问题排查"],
  ["Click a card to open it in the lightbox, and right-click it for the card menu. Shift+right-click opens the browser's own menu.", "左键点击卡片在灯箱中打开，右键打开卡片菜单；按住 Shift+右键 可打开浏览器默认菜单。"],
  ["Drag a card onto a Load Image node to use it as that node's image, or onto the canvas to load its workflow. The image is copied into ComfyUI's input folder. If a file of that name is already there, ComfyUI reuses it when it is identical, and otherwise keeps it and saves the copy under a new name.", "将卡片拖到 Load Image 节点上可直接载入图像，拖到画布空白处则加载工作流。载入的图像会复制到 ComfyUI 的 input 目录；若已有同名文件且内容相同会直接复用，否则自动以新名称保存。"],
  ["The star on a card, shown while the pointer is on it, makes the file a favorite. Favorites in the folder dropdown shows the favorites of the root on screen.", "悬停在卡片上时点击星标即可收藏；在文件夹下拉中选择“收藏”可查看当前根目录的所有收藏项。"],
  ["New files appear by themselves. Files from a ComfyUI run show up as soon as it finishes, and other changes on disk when you come back to the page. The refresh button in the search bar scans the root for any changes.", "新生成的文件会自动出现（ComfyUI 运行结束即显示，外部磁盘变动在切回页面时检测），也可点击搜索栏刷新按钮手动扫描。"],
  ["With more than one root folder, each root keeps its own folders, pins, favorites and search, and a search covers only the root on screen.", "配置多个根目录时，每个根目录独立保存文件夹状态、置顶、收藏与搜索，搜索范围仅限当前显示的根目录。"],
  ["Type a term and press Enter. Everything typed before Enter is one term, spaces included.", "输入关键词后按回车添加标签；回车前输入的全部内容（含空格）会作为一个整体关键词。"],
  ["A plain term looks through file names, folder names and all the metadata except the negative prompt.", "不带前缀的关键词会搜索文件名、文件夹名以及除负向提示词之外的所有元数据。"],
  ["A minus in front of a term excludes it from the search. For instance, searching for `-euler` will show all the results that don't contain euler.", "在关键词前加减号可排除包含该内容的结果，例如 `-euler` 会排除包含 euler 的文件。"],
  ["With two or more terms, AND or OR in the search bar decides whether a file must match all of them or any.", "输入多个关键词时，可通过搜索栏中的“且/或”切换全部匹配或任意匹配。"],
  ["A search stays within the folder picked and the filters, so one that finds nothing may be looking in the wrong folder.", "搜索仅在当前所选文件夹和媒体筛选范围内生效；若无结果，请检查是否选对了文件夹。"],
  ["To save a search, click into the search bar and choose Save current search.", "点击搜索栏并选择“保存当前搜索”即可收藏常用搜索条件。"],
  ["Search results have a badge showing what section matched.", "搜索结果卡片下方会以徽章形式标出命中的字段分组。"],
  ["A file made using another image or audio file has a Source Image or Source Audio tab next to Generated, or Source Media when it has both, showing that file and its own settings.", "若文件基于其他图像或音频生成，“生成结果”旁会出现“源图像 / 源音频 / 源媒体”标签页，可查看源文件及其元数据。"],
  ["Space plays and pauses a video or audio file.", "按空格键可播放或暂停视频/音频。"],
  ["Opening a preset's row shows what loading it would change, with ticks to load only some parts. After a load or a restore, Undo in the Backups section reverses it.", "展开预设行可预览加载后的变更并勾选仅加载部分内容；加载或还原后可在“备份”区域点击“撤销”。"],
  ["Presets don't include favorites, saved searches, pinned folders or the theme order.", "预设不包含收藏、已保存搜索、置顶文件夹及主题排序。"],
  ["Editing a built-in theme makes a copy of it first. Themes export and import as `.sbgtheme` files.", "修改内置主题会自动先创建副本；主题支持以 `.sbgtheme` 文件导出与导入。"],
  ["Settings saved by ComfyUI, Automatic1111, Forge, SD.Next, Fooocus and CivitAI's generator.", "支持读取 ComfyUI、Automatic1111、Forge、SD.Next、Fooocus 与 CivitAI 生成器写入的参数。"],
  ["Images in PNG, JPEG and WebP, video in MP4, WebM, MOV, MKV and AVI, and audio in MP3, FLAC, WAV, OGG, Opus and M4A. Other file types are not shown.", "支持图片（PNG/JPEG/WebP）、视频（MP4/WebM/MOV/MKV/AVI）和音频（MP3/FLAC/WAV/OGG/Opus/M4A），其他格式不会显示。"],
  ["A file whose settings can't be read still appears in the gallery and opens, with only its file details.", "无法读取生成参数的文件仍会在图库中显示并可打开，仅展示基础文件信息。"],
  ["If files are missing, or deleted files still show, press Refresh in the search bar.", "如果缺少文件或已删除的文件仍显示，请点击搜索栏中的刷新按钮。"],
  ["If generation settings look wrong or are missing after an update, press Rebuild index in Diagnostics. It reads every file again while the gallery stays usable.", "如果更新后生成参数显示异常或缺失，请在“诊断”页点击“重建索引”，重建期间图库仍可正常使用。"],
  ["If thumbnails or details look out of date, clear the browser caches in Diagnostics.", "如果缩略图或详情未更新，请在“诊断”页清除浏览器缓存。"],

  // 常见错误与通知
  ["Couldn't save the change: the gallery settings couldn't be read. Refresh the page and try again.", "无法保存更改：未能读取图库设置。请刷新页面后重试。"],
]);

// ---------------------------------------------------------------------------
// 2. 动态模板正则规则
// ---------------------------------------------------------------------------
const ACTION_ZH = {
  "cache the metadata": "缓存元数据",
  "cache the thumbnails": "缓存缩略图",
  "clear the metadata cache": "清除元数据缓存",
  "clear the thumbnail cache": "清除缩略图缓存",
  "copy the prompt": "复制提示词",
  "copy the workflow": "复制工作流",
  "copy to the clipboard": "复制到剪贴板",
  "delete the backup": "删除备份",
  "delete the file": "删除文件",
  "delete the preset": "删除预设",
  "exclude the folder": "排除文件夹",
  "export the preset": "导出预设",
  "export the theme": "导出主题",
  "go fullscreen": "进入全屏",
  "import the file": "导入文件",
  "load diagnostics": "加载诊断信息",
  "load the field list": "加载字段列表",
  "load the files": "加载文件列表",
  "load the folders below": "加载文件夹列表",
  "load the preset": "加载预设",
  "load the sample metadata": "加载示例元数据",
  "load the theme list": "加载主题列表",
  "load the workflow": "加载工作流",
  "load this file": "加载该文件",
  "open the folder settings file": "打开文件夹配置文件",
  "open the preset": "打开预设",
  "read the backup": "读取备份",
  "rebuild the metadata index": "重建元数据索引",
  "build the search index": "构建搜索索引",
  "remove the folder": "移除文件夹",
  "remove the saved color": "移除已保存颜色",
  "rename the preset": "重命名预设",
  "rename the theme": "重命名主题",
  "save the color": "保存颜色",
  "save the preset": "保存预设",
  "save the theme": "保存主题",
  "save this setting": "保存此设置",
  "start the rebuild": "启动索引重建",
};

const REASON_ZH = {
  "ComfyUI didn't answer": "ComfyUI 未响应",
  "ComfyUI's answer couldn't be read": "无法解析 ComfyUI 返回的数据",
  "this browser's storage is full or blocked": "浏览器存储空间已满或被禁用",
  "this browser's storage is unavailable": "浏览器存储不可用",
  "this browser doesn't offer it": "当前浏览器不支持此功能",
  "the file's workflow is damaged": "该文件的工作流数据已损坏",
  "the gallery can't read it": "图库无法读取该文件",
  "the upload to ComfyUI failed": "上传到 ComfyUI 失败",
  "the node has no image field": "该节点没有 image 字段",
};

function translateRelTime(s) {
  if (s === "just now") return "刚刚";
  const m = /^(\d+)([mhd]) ago$/.exec(s);
  if (!m) return s;
  const unit = m[2] === "m" ? "分钟前" : m[2] === "h" ? "小时前" : "天前";
  return `${m[1]} ${unit}`;
}

const PATTERNS = [
  // 数量与分页
  [/^([\d,]+) of ([\d,]+)$/, "$1 / $2"],
  [/^([\d,]+) files$/, "$1 个文件"],
  [/^([\d,]+) files · scanned (.+)$/, (_, n, t) => `${n} 个文件 · 扫描于 ${translateRelTime(t)}`],
  [/^([\d,]+) thumbnails$/, "$1 张缩略图"],
  [/^([\d,]+) entries$/, "$1 条记录"],

  // 卡片底部：大小 · 相对时间
  [/^(.+?) · (just now|\d+[mhd] ago)$/, (_, left, t) => `${left} · ${translateRelTime(t)}`],
  [/^(just now|\d+[mhd] ago)$/, (_, t) => translateRelTime(t)],

  // 索引与缓存进度
  [/^Indexing · (.+)$/, "正在索引 · $1"],
  [/^Indexing done, ([\d,]+) files?$/, "索引完成，共 $1 个文件"],
  [/^Scanning folder… ([\d,]+) found$/, "正在扫描文件夹… 已找到 $1 个"],
  [/^Rebuilding metadata index… (.+)$/, "正在重建元数据索引… $1"],
  [/^Rebuilding \((\d+)%\)$/, "正在重建 ($1%)"],
  [/^Caching… (\d+)\/(\d+)$/, "正在缓存… $1/$2"],
  [/^Showing ([\d,]+) of ([\d,]+)\. Type to narrow\.$/, "当前显示 $1 / $2 项，输入关键词进一步筛选。"],

  // 带快捷键后缀的标题（如 "Previous (ArrowLeft, a, j)"）
  [/^(Previous|Next|Close|Delete|Compare with another file|Favorite|Unfavorite) \((.+)\)$/, (_, label, keys) => `${EXACT.get(label) || label} (${keys})`],
  [/^Delete \((.+)\)\. Moves this file to the Recycle Bin or Trash, or to the gallery's trash folder when the drive has none\. While comparing, this deletes the left file\.$/, "删除 ($1)。将此文件移至回收站（无回收站时移入图库 .sbg-trash 文件夹）。对比模式下将删除左侧文件。"],

  // 路径、对比与操作提示
  [/^Folder: (.+)$/, "文件夹：$1"],
  [/^Root folder: (.+)$/, "根目录：$1"],
  [/^Comparing: (.+)$/, "正在对比：$1"],
  [/^Actions for (.+)$/, "$1 的操作"],
  [/^Moved to (.+?)\.?$/, "已移至 $1"],
  [/^Backup moved to (.+?)\.?$/, "备份已移至 $1"],
  [/^"(.+)" moved to (.+?)\.?$/, "“$1”已移至 $2。"],
  [/^Theme "(.+)" moved to (.+?)\.?$/, "主题“$1”已移至 $2。"],
  [/^"(.+)" is already excluded\.?$/, "“$1”已在排除列表中。"],
  [/^"(.+)" is already in the preset list\.?$/, "“$1”已在预设列表中。"],
  [/^"(.+)" is already in the theme list\.?$/, "“$1”已在主题列表中。"],
  [/^Delete "(.+)"$/, "删除“$1”"],
  [/^Rename the preset (.+)$/, "重命名预设 $1"],
  [/^Before loading the preset "(.+)"$/, "加载预设“$1”之前"],
  [/^(\d+) hidden sections? not shown\.$/, "已隐藏 $1 个未显示的分组。"],
  [/^Copy (\d+) selected$/, "复制已选的 $1 项"],
  [/^Add a key for (.+)$/, (_, lbl) => `为“${EXACT.get(lbl) || lbl}”添加快捷键`],
  [/^Cancel adding a key for (.+)$/, (_, lbl) => `取消为“${EXACT.get(lbl) || lbl}”添加快捷键`],
  [/^Reset (.+)$/, (_, lbl) => `重置 ${EXACT.get(lbl) || lbl}`],
  [/^Remove (.+) from (.+)$/, (_, k, lbl) => `从“${EXACT.get(lbl) || lbl}”中移除 ${k}`],
  [/^Use the saved color (.+)$/, "使用已保存颜色 $1"],
  [/^Remove the saved color (.+)$/, "移除已保存颜色 $1"],
  [/^Show or hide the subfolders of (.+)$/, "展开或折叠 $1 的子文件夹"],
  [/^Auto-Refresh Interval is set to (\d+) seconds, the (shortest|longest) allowed\.$/, (_, sec, lim) => `自动刷新间隔已设为 ${sec} 秒（允许的最${lim === "shortest" ? "短" : "长"}值）。`],
  [/^The metadata of (\d+) files? couldn't be fetched, so it wasn't cached\.$/, "有 $1 个文件的元数据获取失败，未能缓存。"],
  [/^(\d+) thumbnails couldn't be fetched, so they weren't cached\.$/, "有 $1 张缩略图获取失败，未能缓存。"],
  [/^(.+) \(can't be read\)$/, "$1（无法读取）"],
  [/^when (.+) exists$/, "当 $1 存在时"],

  // 通用失败 Toast：Couldn't <action>: <reason>
  [/^Couldn't ([^:.]+)(?:: (.+?))?\.?$/, (_, action, reason) => {
    const act = ACTION_ZH[action] || action;
    if (!reason) return `无法${act}。`;
    const why = REASON_ZH[reason] || reason;
    return `无法${act}：${why}。`;
  }],
];

function translateText(raw) {
  if (!raw || typeof raw !== "string") return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;

  let translated = EXACT.get(trimmed);
  if (translated === undefined) {
    for (const [re, repl] of PATTERNS) {
      if (re.test(trimmed)) {
        translated = trimmed.replace(re, repl);
        break;
      }
    }
  }
  if (translated === undefined || translated === trimmed) return raw;

  // 保留首尾空白
  const lead = raw.slice(0, raw.indexOf(trimmed));
  const tail = raw.slice(raw.indexOf(trimmed) + trimmed.length);
  return lead + translated + tail;
}

// ---------------------------------------------------------------------------
// 3. 安全过滤：绝不翻译用户输入、代码、路径、提示词、文件名和元数据值
// ---------------------------------------------------------------------------
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "CODE", "PRE", "TEXTAREA", "SVG", "NOSCRIPT"]);
const SKIP_SELECTOR = [
  ".sbg-meta-value",
  ".sbg-prompt-text",
  ".sbg-raw-json",
  ".sbg-card__name",
  ".sbg-lb__bottom-name",
  ".sbg-gs-value--path",
  ".sbg-gs-path",
  ".sbg-gs-subpath",
  ".sbg-search-tag__text",
  ".sbg-meta-card__title",
  ".sbg-meta-card__detail",
].join(",");

const SBG_ROOT_SELECTOR = [
  ".sbg-root",
  ".sbg-lightbox",
  ".sbg-lb",
  ".sbg-lb-overlay",
  ".sbg-card-menu",
  ".sbg-popover",
  ".sbg-dropdown",
  ".sbg-ly3-xfer-overlay",
  ".sbg-toasts",
].join(",");

const ATTRS = ["title", "placeholder", "aria-label"];

function isSkippedElement(el) {
  if (!el || el.nodeType !== 1) return true;
  if (SKIP_TAGS.has(el.tagName)) return true;
  return Boolean(el.closest && el.closest(SKIP_SELECTOR));
}

function isInsideSbg(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  if (!el) return false;
  if (typeof el.className === "string" && el.className.includes("sbg-")) return true;
  return Boolean(el.closest && el.closest(SBG_ROOT_SELECTOR));
}

let _translating = false;

function translateElementAttrs(el) {
  if (!el || el.nodeType !== 1 || SKIP_TAGS.has(el.tagName)) return;
  for (const attr of ATTRS) {
    const val = el.getAttribute(attr);
    if (!val) continue;
    const next = translateText(val);
    if (next !== val) el.setAttribute(attr, next);
  }
}

function translateTextNode(node) {
  if (!node || node.nodeType !== 3) return;
  const parent = node.parentElement;
  if (!parent || isSkippedElement(parent)) return;
  const val = node.nodeValue;
  const next = translateText(val);
  if (next !== val) node.nodeValue = next;
}

function translateSubtree(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    if (isInsideSbg(root)) translateTextNode(root);
    return;
  }
  if (root.nodeType !== 1) return;

  // 处理 ComfyUI 侧边栏上的 Sidebar Gallery 入口按钮
  if (
    root.getAttribute?.("aria-label") === "Sidebar Gallery" ||
    root.getAttribute?.("title") === "Sidebar Gallery"
  ) {
    translateElementAttrs(root);
  }

  const inSbg = isInsideSbg(root);
  if (inSbg) {
    translateElementAttrs(root);
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      null
    );
    let cur = walker.nextNode();
    while (cur) {
      if (cur.nodeType === 1) {
        if (!SKIP_TAGS.has(cur.tagName)) translateElementAttrs(cur);
      } else if (cur.nodeType === 3) {
        translateTextNode(cur);
      }
      cur = walker.nextNode();
    }
    return;
  }

  // 若新增的是 ComfyUI 容器，查找其中挂载的 SBG 根节点与侧边栏按钮
  if (root.querySelectorAll) {
    for (const sbgNode of root.querySelectorAll(SBG_ROOT_SELECTOR)) {
      translateSubtree(sbgNode);
    }
    for (const tabBtn of root.querySelectorAll('[title="Sidebar Gallery"], [aria-label="Sidebar Gallery"]')) {
      translateElementAttrs(tabBtn);
      for (const t of tabBtn.querySelectorAll("*")) {
        if (t.childNodes.length === 1 && t.firstChild.nodeType === 3 && t.firstChild.nodeValue.trim() === "Gallery") {
          t.firstChild.nodeValue = "图库";
        }
      }
    }
  }
}

function startObserver() {
  if (!isEnabled() || typeof document === "undefined") return;

  const run = (fn) => {
    if (_translating) return;
    _translating = true;
    try {
      fn();
    } finally {
      _translating = false;
    }
  };

  const observer = new MutationObserver((mutations) => {
    run(() => {
      for (const m of mutations) {
        if (m.type === "childList") {
          for (const node of m.addedNodes) translateSubtree(node);
        } else if (m.type === "characterData") {
          if (isInsideSbg(m.target)) translateTextNode(m.target);
        } else if (m.type === "attributes") {
          if (
            isInsideSbg(m.target) ||
            m.target.getAttribute?.("title") === "Sidebar Gallery" ||
            m.target.getAttribute?.("aria-label") === "Sidebar Gallery"
          ) {
            translateElementAttrs(m.target);
          }
        }
      }
    });
  });

  const attach = () => {
    if (!document.body) return;
    run(() => translateSubtree(document.body));
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach, { once: true });
  } else {
    attach();
  }

  // 暴露调试与开关接口
  window.SBG_I18N = {
    version: "1.0.0-zh",
    translate: translateText,
    enable() {
      try { localStorage.setItem(STORAGE_KEY, "1"); } catch {}
      location.reload();
    },
    disable() {
      try { localStorage.setItem(STORAGE_KEY, "0"); } catch {}
      location.reload();
    },
  };
}

startObserver();
