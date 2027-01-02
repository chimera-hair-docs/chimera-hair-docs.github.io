// @ts-check
// 「機能の説明」は、Inspectorの4つのタブと同じ分け方・同じ並び順にする。画面で項目を別のタブへ移したら、ここも直す。
// ページをタブごとのフォルダに分けないのは、URLが変わって、外から張られたリンクが切れるため

// Inspectorで項目の横に出る絵と同じ物（static/img/icons/ページ名.png）。足すときは custom.css にも書く
const withIcon = ['shading-unify', 'fake-shadow', 'mesh-cut', 'see-through-eyes', 'hair-sway', 'hair-overlap'];

/** @type {(name: string) => import('@docusaurus/plugin-content-docs').SidebarItemConfig} */
const page = (name) => ({
  type: 'doc',
  id: `features/${name}`,
  className: withIcon.includes(name) ? `menu-icon menu-icon--${name}` : undefined,
});

/** @type {(label: string, items: string[]) => import('@docusaurus/plugin-content-docs').SidebarItemConfig} */
const group = (label, items) => ({type: 'category', label, collapsed: false, items: items.map(page)});

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  manual: [
    'intro',
    {
      type: 'category',
      label: 'かんたんな使い方',
      collapsed: false,
      link: {
        type: 'generated-index',
        title: 'かんたんな使い方',
        description: 'はじめて使うときの流れです。やりたいことに近いほうを選んでください。',
        slug: '/getting-started',
      },
      items: ['getting-started/make-chimera-hair', 'getting-started/deform-only'],
    },
    {
      type: 'category',
      label: '困ったとき',
      collapsed: false,
      link: {
        type: 'generated-index',
        title: '困ったとき',
        description: '困っていることに近いほうを選んでください。右上の検索欄に、画面に出たメッセージや困っていることを入れて探すこともできます。',
        slug: '/troubleshooting',
      },
      items: ['troubleshooting/symptoms', 'troubleshooting/messages'],
    },
    {
      type: 'category',
      label: '機能の説明',
      collapsed: false,
      items: [
        group('はじめに見る', ['index', 'inspector']),
        group('基本', ['basic-settings', 'mesh-merge', 'texture-settings']),
        group('色合わせ', ['color-matching', 'color-fine-tuning', 'checks']),
        group('形と影', ['shading-unify', 'fake-shadow', 'mesh-cut', 'see-through-eyes', 'hair-sway', 'hair-overlap']),
        group('変形', ['mesh-deformation', 'strand-editing']),
        group('タブの外', ['export', 'material-settings', 'deform-standalone', 'mesh-delete-standalone', 'ear-blend-standalone']),
      ],
    },
    'other-tools',
    'glossary',
    'changelog',
    'terms',
  ],
};

export default sidebars;
