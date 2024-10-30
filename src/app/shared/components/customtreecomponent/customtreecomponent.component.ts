import { Component } from '@angular/core';
import { MatTreeModule } from '@angular/material/tree';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { NestedTreeControl } from '@angular/cdk/tree'; // Para árvores aninhadas
import { MatTreeNestedDataSource } from '@angular/material/tree'; // Para dados aninhados

export interface Node {
  name: string;
  children?: Node[];
}

@Component({
  selector: 'app-custom-tree-component',
  standalone: true,
  imports: [MatTreeModule, CommonModule, MatIconModule],
  template: `
    <mat-tree [dataSource]="dataSource" [treeControl]="treeControl" class="example-tree">
      <mat-tree-node *matTreeNodeDef="let node" matTreeNodeToggle>
        <button mat-icon-button disabled></button>
        {{ node.name }}
      </mat-tree-node>

      <mat-tree-node *matTreeNodeDef="let node; when: hasChildren" matTreeNodePadding>
        <button mat-icon-button matTreeNodeToggle>
          <mat-icon>
            {{ treeControl.isExpanded(node) ? 'expand_more' : 'chevron_right' }}
          </mat-icon>
        </button>
        {{ node.name }}
      </mat-tree-node>
    </mat-tree>
  `,
  styleUrls: ['./customtreecomponent.component.scss'],
})
export class CustomTreeComponent {
  treeControl: NestedTreeControl<Node>;
  dataSource: MatTreeNestedDataSource<Node>;

  // Dados da árvore
  data: Node[] = [
    {
      name: 'Admin',
      children: [
        { name: 'Dashboard' },
        { name: 'Manage Users' },
        { name: 'Reports' },
      ],
    },
    {
      name: 'Settings',
      children: [
        { name: 'Profile' },
        { name: 'Preferences' },
      ],
    },
  ];

  constructor() {
    // Inicializando o TreeControl
    this.treeControl = new NestedTreeControl<Node>(node => node.children || []);
    this.dataSource = new MatTreeNestedDataSource<Node>();
    this.dataSource.data = this.data; // Atribuindo os dados à fonte de dados
  }

  // Função para verificar se o nó tem filhos
  hasChildren = (_: number, node: Node): boolean => !!node.children?.length;
}